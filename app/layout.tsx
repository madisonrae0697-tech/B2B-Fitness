import type {Metadata} from 'next';
import './globals.css';
import { business } from '@/data/business';

export const metadata: Metadata = {
  title: `${business.name} | Premium Gym in Pune`,
  description: business.description,
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className="antialiased font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
