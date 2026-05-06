import './globals.css';
import Providers from './providers';

export const metadata = {
  title:       'EduBroadcast – Content Broadcasting System',
  description: 'A production-grade educational content broadcasting platform for teachers and principals.',
  keywords:    ['education', 'broadcasting', 'content management', 'dashboard'],
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title:       'EduBroadcast',
    description: 'Educational Content Broadcasting System',
    type:        'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
