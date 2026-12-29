import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = 'https://umarnaqvi-portfolio.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Umar Naqvi (Mohammed Umar Ben Naqvi) | Product, Growth & Business Operations',
    template: '%s | Umar Naqvi',
  },
  description:
    'Official portfolio of Umar Naqvi (Mohammed Umar Ben Naqvi), a Product, Growth & Business Operations professional at LeadIcon Technologies (Bengaluru) and AI-Native Builder. Working apps within 24 hours, finalized products in 72.',
  keywords: [
    'Umar Naqvi',
    'Mohammed Umar Ben Naqvi',
    'Mohammed Umar Naqvi',
    'Umar Naqvi portfolio',
    'Umar Naqvi LeadIcon',
    'Umar Naqvi Bengaluru',
    'LeadIcon Technologies',
    'Product Operations',
    'Growth Marketing',
    'Business Analyst',
    'AI-Native Builder',
    'BillFlow',
    'Next.js',
    'Firebase',
  ],
  authors: [{ name: 'Umar Naqvi (Mohammed Umar Ben Naqvi)', url: SITE_URL }],
  creator: 'Umar Naqvi',
  publisher: 'Umar Naqvi',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Umar Naqvi (Mohammed Umar Ben Naqvi) | Product, Growth & Business Operations',
    description:
      'Official site of Umar Naqvi (Mohammed Umar Ben Naqvi). Turning customer requirements into working apps in 24 hours, and finalized products in 72 at LeadIcon Technologies, Bengaluru.',
    url: SITE_URL,
    siteName: 'Umar Naqvi',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 600,
        alt: 'Umar Naqvi (Mohammed Umar Ben Naqvi)',
      },
    ],
    locale: 'en_IN',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Umar Naqvi (Mohammed Umar Ben Naqvi) | Product, Growth & AI-Native Builder',
    description:
      'Official portfolio of Umar Naqvi at LeadIcon Technologies · Working apps in 24h, finalized in 72h.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLdGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Mohammed Umar Ben Naqvi',
        alternateName: [
          'Umar Naqvi',
          'Mohammed Umar Naqvi',
          'Md Umar Naqvi',
          'Umar Ben Naqvi',
        ],
        givenName: 'Mohammed Umar',
        familyName: 'Naqvi',
        jobTitle: 'Business Development Associate - Product, Growth & Business Operations',
        description:
          'Umar Naqvi (Mohammed Umar Ben Naqvi) is a cross-functional Product, Growth & Business Operations professional and AI-Native Builder based in Bengaluru, India. At LeadIcon Technologies Pvt. Ltd., he delivers working apps and products within 24 hours of initial customer contact, then optimizes and finalizes them within 72 hours.',
        url: SITE_URL,
        mainEntityOfPage: `${SITE_URL}/about`,
        image: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
        email: 'mailto:mdumarnaqvi4@gmail.com',
        telephone: '+91-73491-08925',
        homeLocation: {
          '@type': 'Place',
          name: 'Bengaluru, Karnataka, India',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Bengaluru',
          addressRegion: 'Karnataka',
          addressCountry: 'IN',
        },
        worksFor: {
          '@type': 'Organization',
          name: 'LeadIcon Technologies Pvt. Ltd.',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Bengaluru',
            addressRegion: 'Karnataka',
            addressCountry: 'IN',
          },
        },
        alumniOf: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'Golden Gate University',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'San Francisco',
              addressRegion: 'CA',
              addressCountry: 'US',
            },
          },
          {
            '@type': 'CollegeOrUniversity',
            name: 'BLDE A. S. Patil College of Commerce',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Vijayapura',
              addressRegion: 'Karnataka',
              addressCountry: 'IN',
            },
          },
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'MBA, Marketing (GPA 3.82/4.00)',
            recognizedBy: { '@type': 'CollegeOrUniversity', name: 'Golden Gate University' },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Google Ads Search Certification',
            recognizedBy: { '@type': 'Organization', name: 'Google' },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'Google Analytics Certification (GA4)',
            recognizedBy: { '@type': 'Organization', name: 'Google' },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            name: 'HubSpot Inbound Certification',
            recognizedBy: { '@type': 'Organization', name: 'HubSpot Academy' },
          },
        ],
        knowsLanguage: ['English', 'Hindi', 'Kannada'],
        knowsAbout: [
          'Product Management',
          'Product Operations',
          'Rapid Prototyping (24h to 72h Delivery)',
          'Growth Marketing',
          'Performance Marketing',
          'Google Ads',
          'Meta Ads',
          'LinkedIn Ads',
          'Technical SEO',
          'Business Analysis',
          'SAP CRM',
          'Salesforce',
          'HubSpot',
          'Tableau',
          'Power BI',
          'AI-Native Software Building',
          'Retrieval-Augmented Generation (RAG)',
          'Next.js',
          'Firebase',
        ],
        sameAs: [
          SITE_URL,
          'https://www.linkedin.com/in/mohammedumarnaqvi/',
          'https://github.com/mdumarnaqvi',
          'https://www.instagram.com/umar_irwin/',
          'https://x.com/umar_irwin',
          'https://wa.me/917349108925',
          'https://billflow.shop',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Umar Naqvi (Mohammed Umar Ben Naqvi) Portfolio',
        alternateName: ['Umar Naqvi', 'Umar Naqvi Portfolio'],
        description:
          'Official website and AI-powered portfolio of Umar Naqvi (Mohammed Umar Ben Naqvi).',
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}/#person` },
        about: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: 'Umar Naqvi (Mohammed Umar Ben Naqvi) | Official Portfolio',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        about: { '@id': `${SITE_URL}/#person` },
        dateModified: '2026-12-29',
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="google-site-verification" content="f-2Q2fSTk4Xf_WVRYPupC3ieUnjNg9cANlFkX8XZbtk" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="me" href="https://www.linkedin.com/in/mohammedumarnaqvi/" />
        <link rel="me" href="https://github.com/mdumarnaqvi" />
        <link rel="me" href="https://www.instagram.com/umar_irwin/" />
        <link rel="me" href="https://x.com/umar_irwin" />
        <link rel="author" href={`${SITE_URL}/about`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body className="font-sans antialiased min-h-screen bg-[#090b0f] text-zinc-100 selection:bg-cyan-400/25 selection:text-cyan-100">
        <div className="ambient-canvas" aria-hidden="true" />
        <div className="ambient-grain" aria-hidden="true" />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
