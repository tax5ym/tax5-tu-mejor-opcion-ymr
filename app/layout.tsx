import type { Metadata, Viewport } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'TAX5',
  description: 'Tu mejor opción',
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Audiowide&family=Rajdhani:wght@400;600;700&display=swap" rel="stylesheet" />
        <link rel="apple-touch-icon" href="/icon-apple.png" />
      </head>
      <body className={cn('font-body antialiased')}>
        <div id="splash-screen">
          <video
            id="splash-video-element"
            autoPlay
            muted
            playsInline
            src="/splash.mp4"
            className="splash-video"
          ></video>
        </div>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
