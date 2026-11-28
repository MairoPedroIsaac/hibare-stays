import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What Hibare collects when you enquire, book a move or list a property, and how you stay in control of it.',
};

const mail = <a href="mailto:Hibarestays@gmail.com" style={{ color: '#162A1E' }}>Hibarestays@gmail.com</a>;

export default function PrivacyPage() {
  return (
    <LegalPage
      kicker="PRIVACY POLICY"
      title="Your details, kept with care."
      updated="27 November 2026"
      intro={<p style={{ margin: 0 }}>Hibare helps people in Kigali find a place to stay, move their things and list their property. To do that we need a few details from you. This page explains what we collect, why, who sees it and what you can ask us to do with it. It follows Rwanda&apos;s Law No. 058/2021 on the protection of personal data and privacy.</p>}
      sections={[
        {
          heading: 'Who we are',
          body: <p style={{ margin: 0 }}>Hibare is based in Kigali, Rwanda, and is responsible for the personal data collected on this website. For anything about your data, email {mail}.</p>,
        },
        {
          heading: 'What we collect',
          body: (
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              <li><strong>When you send an enquiry:</strong> your name, WhatsApp number, the date you want to move in or check in, your message, and which listing it is about.</li>
              <li><strong>When you book a move:</strong> your name, WhatsApp number, the areas you are moving from and to, the vehicle, the distance, the quoted price and your moving date.</li>
              <li><strong>When you list a property:</strong> your name, WhatsApp number and the details of the property, including price, rooms, amenities, description and the names of photos you choose.</li>
              <li><strong>When you sign in with Google:</strong> your name, email address and profile photo, as shared by Google. We never see your Google password.</li>
            </ul>
          ),
        },
        {
          heading: 'Why we use it',
          body: <p style={{ margin: 0 }}>Only to answer your enquiry, arrange your move, review and publish your listing, and show your history in your account. We contact you on the WhatsApp number or email you gave us. We do not sell your data, and we do not use it for advertising.</p>,
        },
        {
          heading: 'What stays on your own device',
          body: <p style={{ margin: 0 }}>While you fill in a form, what you type is kept in your browser so you don&apos;t lose it if the page reloads. It stays on your device and is only sent to us when you press send. We also use cookies that are needed to keep you signed in. We don&apos;t use advertising or tracking cookies.</p>,
        },
        {
          heading: 'Who else handles it',
          body: (
            <>
              <p style={{ margin: '0 0 10px' }}>The Hibare team sees what you send. A few trusted services help us run the site and only process data on our behalf:</p>
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                <li><strong>Neon</strong>, which hosts our database on servers in the European Union (Frankfurt, Germany).</li>
                <li><strong>Google</strong>, if you choose to sign in with your Google account.</li>
              </ul>
              <p style={{ margin: '10px 0 0' }}>When you list a property, the property details become public on Stays. Your name and phone number are not shown.</p>
            </>
          ),
        },
        {
          heading: 'How long we keep it',
          body: <p style={{ margin: 0 }}>We keep enquiries, bookings and listing requests for as long as we need them to serve you, and for up to two years after our last contact with you, unless the law requires us to keep them longer. You can ask us to delete them sooner.</p>,
        },
        {
          heading: 'Your rights',
          body: <p style={{ margin: 0 }}>You can ask to see the data we hold about you, correct it, delete it, receive a copy, or object to how we use it. Email {mail} and we will reply within 30 days. If you are not happy with our answer, you can contact Rwanda&apos;s National Cyber Security Authority, which oversees data protection.</p>,
        },
        {
          heading: 'Changes',
          body: <p style={{ margin: 0 }}>If we change this policy, we will update the date at the top of this page. The terms for using Hibare are in our <Link href="/terms" style={{ color: '#162A1E' }}>Terms of Use</Link>.</p>,
        },
      ]}
    />
  );
}
