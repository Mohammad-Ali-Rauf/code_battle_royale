import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import { SocketProvider } from '@/contexts/SocketContext';

const poppins = Poppins({ subsets: ['latin'], weight: ["400"] });

export const metadata: Metadata = {
  title: 'Code Battle Royale',
  description: '100 developers enter. 1 coder remains.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <SocketProvider>
          {children}
        </SocketProvider>
      </body>
    </html>
  );
}