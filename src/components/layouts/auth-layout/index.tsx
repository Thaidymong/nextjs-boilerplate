'use client';

import { LocaleSwitcher } from '@/components/common';
// import Footer from './footer';
import Image from 'next/image'

interface AuthLayoutProps {
  children: React.ReactNode
}

export const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <div className="container mx-auto px-4 md:px-6 lg:px-8">
      <header className="flex h-20 items-center justify-between px-4 md:px-6">
        <div
          className="flex items-center"
        >
          {/* <Image
            src="/mong.jpg"
            width={200}
            height={200}
            alt="author"
            className="w-[60px] h-[60px] rounded-full"
            priority
          /> */}
        </div>
        <div className='flex items-center gap-1'>
          <LocaleSwitcher />
        </div>
      </header>
      {children}
      {/* <Footer /> */}
    </div>
  );
};
