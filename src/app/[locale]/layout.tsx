import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Hanuman, Inter } from 'next/font/google'
import { cn } from '@/lib/utils'
import { Toaster } from 'sonner'

const hanuman = Hanuman({
  weight: ['400', '700', '900'],
  subsets: ['khmer'],
  variable: '--font-hanuman',
})

const inter = Inter({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-inter',
})

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await props.params
  
  try {
    const t = await getTranslations({ locale, namespace: 'Metadata' })
    return {
      title: {
        default: t('default_title'),
        template: `%s | ${t('default_title')}`,
      },
      description: t('default_description'),
    }
  } catch {
    return {
      title: 'E-Library',
      description: 'E-Library of Moc',
    }
  }
}

export default async function RootLayout(props: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await props.params
  const { children } = props

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={cn('min-h-screen bg-background', inter.variable)}>
        <Toaster richColors />
        {children}
      </body>
    </html>
  )
}