import type {Metadata} from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Medical Education Consultant Noida | MBBS Admission India & Abroad',
  description: 'Your Trusted Partner for Medical Admissions in India & Abroad. Complete admission guidance for MBBS, MD, MS in India, Nepal, Bangladesh, and Russia.',
  keywords: 'Medical Admission Consultant, MBBS Admission India, MBBS Abroad, Medical PG Admission, Study MBBS in Russia, Study MBBS in Nepal, Study MBBS in Bangladesh, Medical Education Consultant Noida, NEET Counselling, Medical College Admission'
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} scroll-smooth`}>
      <body className="font-body text-slate-700 bg-slate-50" suppressHydrationWarning>{children}</body>
    </html>
  );
}
