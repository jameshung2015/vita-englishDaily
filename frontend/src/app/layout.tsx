import type { Metadata } from 'next';
import { Inter, Noto_Serif } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const notoSerif = Noto_Serif({ subsets: ['latin'], variable: '--font-serif', weight: ['400', '700'] });

export const metadata: Metadata = {
  title: 'Shadowing Machine - AI News English Learner',
  description: 'Improve your English with AI-assisted news shadowing.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${notoSerif.variable} font-sans bg-[#fbf9f4] text-stone-900 min-h-screen selection:bg-amber-200 selection:text-amber-900`}>
        {children}
      </body>
    </html>
  );
}
