import type {Metadata} from 'next';
import { Outfit } from 'next/font/google';
import './globals.css'; // Global styles

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Locato - Sarajevo',
  description: 'Premium lifestyle platform for restaurants in Sarajevo',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${outfit.variable} dark`}>
      <body className="font-sans antialiased text-white bg-brand-navy" suppressHydrationWarning>{children}</body>
    </html>
  );
}
