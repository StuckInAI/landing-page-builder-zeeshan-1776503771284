import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nexus — Build Faster, Scale Smarter',
  description: 'The modern platform for teams that want to ship faster, collaborate better, and scale with confidence.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white font-sans antialiased">{children}</body>
    </html>
  );
}
