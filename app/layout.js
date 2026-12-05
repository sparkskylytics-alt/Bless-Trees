import './globals.css';
import HeroEnhancer from './hero-enhancer';
import TiltEnhancer from './tilt-enhancer';
import { SITE_URL, SITE_NAME } from './site';
import JsonLd from './json-ld';
import { address, phones, emails, socialLinks } from './contact-info';

const description =
  'Sheetal Laser Art Gallery (Bless Tree), Muzaffarnagar — custom laser cut temple replicas, awards, wall art, LED lights, photo frames and gift boxes made to order.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Sheetal Laser Art Gallery | Bless Tree – Custom Laser Cut Art & Gifts',
    template: '%s | Sheetal Laser Art Gallery',
  },
  description,
  keywords: [
    'Sheetal Laser Art Gallery',
    'Bless Tree',
    'laser cut art',
    'laser cutting Muzaffarnagar',
    'custom laser art',
    'wooden wall art',
    'temple replica',
    'Ram Mandir replica',
    'Jain temple replica',
    'custom awards',
    'trophies and honour plaques',
    'momento',
    'personalised gifts',
    'wooden cutouts',
    'wooden jigsaw puzzles',
    'photo frames',
    'LED wall art',
    'wooden gift boxes',
    'wooden key holder',
    'wooden home mandir',
    'corporate gifts Muzaffarnagar',
  ],
  applicationName: 'Sheetal Laser Art Gallery',
  authors: [{ name: 'Bless Tree' }],
  icons: {
    icon: '/bless-tree-logo.jpeg',
    shortcut: '/bless-tree-logo.jpeg',
    apple: '/bless-tree-logo.jpeg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Sheetal Laser Art Gallery',
    title: 'Sheetal Laser Art Gallery | Bless Tree',
    description,
    images: [{ url: '/bless-tree-logo.jpeg', width: 415, height: 415, alt: 'Bless Tree logo' }],
  },
  twitter: {
    card: 'summary',
    title: 'Sheetal Laser Art Gallery | Bless Tree',
    description,
    images: ['/bless-tree-logo.jpeg'],
  },
  robots: { index: true, follow: true },
};

const business = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Store',
      '@id': SITE_URL + '/#business',
      name: SITE_NAME,
      alternateName: 'Bless Tree',
      url: SITE_URL,
      logo: SITE_URL + '/bless-tree-logo.jpeg',
      image: SITE_URL + '/ram-mandir-hero.webp',
      description,
      telephone: phones[0].replace(/\s/g, ''),
      email: emails[0],
      address: {
        '@type': 'PostalAddress',
        streetAddress: address.replace(/, Muzaffarnagar$/, ''),
        addressLocality: 'Muzaffarnagar',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
      sameAs: socialLinks.map((s) => s[1]),
    },
    {
      '@type': 'WebSite',
      '@id': SITE_URL + '/#website',
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { '@id': SITE_URL + '/#business' },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <JsonLd data={business} />
        <HeroEnhancer />
        <TiltEnhancer />
        {children}
      </body>
    </html>
  );
}
