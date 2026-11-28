import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { SiteProvider } from '@/components/SiteProvider';
import HideOnAdmin from '@/components/HideOnAdmin';
import { FeedbackProvider } from '@/components/Feedback';
import './globals.css';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
});

// The public address, used for link previews on WhatsApp and social media. Vercel sets this automatically.
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Hibare — Find your space in Kigali',
    template: '%s · Hibare',
  },
  description: 'Stay, rent, or discover your next space in Kigali. Curated apartments, villas and studios, plus Hibare Movers and the Muse Network.',
  openGraph: {
    siteName: 'Hibare',
    type: 'website',
    locale: 'en_GB',
    title: 'Hibare: find a place to call yours in Kigali',
    description: 'Furnished stays, monthly and long-term rentals, and Hibare Movers. Browse spaces in Kiyovu, Kimihurura, Kacyiru, Nyarutarama and Gishushu.',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable}`}>
      <body>
        <SiteProvider>
          <FeedbackProvider>
          <div id="top" style={{ background: '#F8F1E6', color: '#17211A', fontFamily: 'var(--font-sans)', lineHeight: 1.5 }}>
            <HideOnAdmin><SiteHeader /></HideOnAdmin>
            <main>{children}</main>
            <HideOnAdmin><SiteFooter /></HideOnAdmin>
          </div>
          </FeedbackProvider>
        </SiteProvider>
      </body>
    </html>
  );
}
