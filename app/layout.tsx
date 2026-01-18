import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Atlas Automator | Faceless Video AI',
  description:
    'Generate viral-ready faceless video scripts, storyboards, and automation blueprints tailored for YouTube growth.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
