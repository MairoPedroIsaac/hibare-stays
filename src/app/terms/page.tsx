import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The ground rules for finding a space, booking a move and listing a property on Hibare.',
};

const mail = <a href="mailto:Hibarestays@gmail.com" style={{ color: '#162A1E' }}>Hibarestays@gmail.com</a>;

export default function TermsPage() {
  return (
    <LegalPage
      kicker="TERMS OF USE"
      title="The ground rules."
      updated="27 November 2026"
      intro={<p style={{ margin: 0 }}>These terms apply when you use the Hibare website to look for a space, send an enquiry, book a move or list a property. By using the site you agree to them.</p>}
      sections={[
        {
          heading: 'What Hibare does',
          body: <p style={{ margin: 0 }}>Hibare shows homes for rent and short stays in Kigali, connects you with the people who own them, and arranges moves through Hibare Movers. Sending an enquiry or a booking is a request. Nothing is final until our team confirms it with you.</p>,
        },
        {
          heading: 'Listings and prices',
          body: <p style={{ margin: 0 }}>Listing details come from property owners. We check them, but we can&apos;t promise every detail is always up to date. Prices are shown in US dollars with a Rwandan franc estimate. The exact amount, dates and conditions are agreed between you and the owner before you move in.</p>,
        },
        {
          heading: 'Moving quotes',
          body: <p style={{ margin: 0 }}>The Movers price is an estimate based on the vehicle and an approximate distance. Hibare Movers confirms the final price with you before your move.</p>,
        },
        {
          heading: 'Listing your property',
          body: <p style={{ margin: 0 }}>When you list a property, you confirm that you own it or are allowed to let it, and that the details and photos you send are true. Our team reviews every request and may decline or take down a listing.</p>,
        },
        {
          heading: 'Payments',
          body: <p style={{ margin: 0 }}>The website does not take payments. Any payment is arranged directly once a stay, rental or move has been confirmed.</p>,
        },
        {
          heading: 'Your account',
          body: <p style={{ margin: 0 }}>You can sign in with Google to keep track of your requests. Please use your own account and keep it secure. We may close accounts that are misused.</p>,
        },
        {
          heading: 'Fair use',
          body: <p style={{ margin: 0 }}>Please don&apos;t send false requests, copy our photos or content without permission, or try to disrupt the site.</p>,
        },
        {
          heading: 'Responsibility',
          body: <p style={{ margin: 0 }}>We work hard to keep Hibare accurate and running, but the site is provided as it is. As far as the law allows, Hibare is not responsible for agreements made directly between guests, tenants and owners.</p>,
        },
        {
          heading: 'Law and contact',
          body: <p style={{ margin: 0 }}>These terms are governed by the laws of Rwanda. How we handle your data is explained in our <Link href="/privacy" style={{ color: '#162A1E' }}>Privacy Policy</Link>. Questions? Email {mail}.</p>,
        },
      ]}
    />
  );
}
