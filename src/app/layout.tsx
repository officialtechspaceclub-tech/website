import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/archivo-black/latin-400.css';
import '@fontsource-variable/inter/wght.css';
import '../styles.css';
import '../page-editorial.css';

export const metadata: Metadata = {
  title: { default: 'TechSpace', template: '%s | TechSpace' },
  description: 'TechSpace is the student-led technology community at SRM University Sonipat.',
  openGraph: {
    type: 'website',
    title: 'TechSpace',
    siteName: 'TechSpace',
    description: 'Possibilities as vast as space.',
  },
  icons: { icon: '/orbit.svg' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
