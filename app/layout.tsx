import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'sonner';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'WhatsApp Scheduler — Automate Your Messages',
  description: 'Schedule and automate WhatsApp messages with a premium experience',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full noise-overlay" style={{ fontFamily: 'var(--font-inter), system-ui, sans-serif' }}>
        {/* Animated mesh gradient background */}
        <div className="mesh-bg" aria-hidden="true" />
        {children}
        <Toaster
          position="top-right"
          theme="dark"
          richColors
          toastOptions={{
            style: {
              background: 'rgba(15, 23, 42, 0.9)',
              border: '1px solid rgba(124, 58, 237, 0.2)',
              color: '#f8fafc',
              fontFamily: 'var(--font-inter)',
              backdropFilter: 'blur(20px)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
            },
          }}
        />
      </body>
    </html>
  );
}
