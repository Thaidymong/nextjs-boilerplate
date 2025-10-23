'use client';

import { LOCALES } from '@/config';
import { usePathname, useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import ReactCountryFlag from 'react-country-flag';
import { Select, SelectContent, SelectItem, SelectTrigger } from '../ui/select';

type LOCALE = (typeof LOCALES)[number];

const flags: Record<
  LOCALE,
  {
    flag: string;
    title: string;
    className?: string;
  }
> = {
  jp: {
    flag: 'jp',
    title: 'JP',
    className: 'font-hanuman',
  },
  en: {
    flag: 'us',
    title: 'EN',
    className: 'font-inter',
  },
};

export const LocaleSwitcher = () => {
  const pathname = usePathname();
  const { locale }: { locale: LOCALE } = useParams();
  const router = useRouter();

  // 1. Remove the calculation of 'updatedPathname' and 'hasLocalePrefix' from the render body.
  // We will perform the logic inside 'updateLocale' to ensure immutability.

  const updateLocale = (newLocale: LOCALE) => {
    // 2. Start the calculation using a new local 'let' variable.
    // Clean the pathname *inside* the function so it's not a derived render-scope variable.
    const currentPath = pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    // change let to const
    // 3. Recalculate 'hasLocalePrefix' based on the cleaned path
    const hasLocalePrefix = LOCALES.some((loc) => currentPath.startsWith(`/${loc}`));

    let finalPathname: string;

    if (hasLocalePrefix) {
      // If a locale prefix exists, replace the current one with the new one.
      // e.g., /en/about -> /jp/about
      finalPathname = currentPath.replace(`/${locale}`, `/${newLocale}`);
    } else {
      // If no locale prefix exists, prepend the new locale.
      // e.g., /about -> /jp/about
      finalPathname = `/${newLocale}${currentPath}`;
    }

    // 4. Push the new path
    router.push(finalPathname);
  };

  return (
    <Select defaultValue={locale} onValueChange={updateLocale}>
      <SelectTrigger aria-label="Select language" className="w-auto min-w-[90px] bg-transparent">
        <div className="flex items-center gap-2 uppercase">
          <ReactCountryFlag
            svg
            className="text-xl"
            countryCode={flags[locale].flag}
            title={flags[locale].flag}
          />
          <span>{flags[locale].title}</span>
        </div>
      </SelectTrigger>
      <SelectContent>
        {LOCALES.map((l) => (
          <SelectItem key={l} value={l}>
            <div className="flex items-center gap-2 uppercase">
              <ReactCountryFlag
                svg
                className="text-xl"
                countryCode={flags[l].flag}
                title={flags[l].flag}
              />
              <span className={flags[l].className}>{flags[l].title}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};