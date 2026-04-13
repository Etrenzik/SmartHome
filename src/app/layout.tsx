import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ChatWidget from '@/components/ai/ChatWidget'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://etrenzik.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Etrenzik — LED Lighting & Electrical Supply | Norcross, GA',
    template: '%s | Etrenzik Wholesale LED Lighting',
  },
  description:
    'Etrenzik is your wholesale LED lighting supply & electrical services partner in Norcross, GA. DLC Premium products, EV charging, smart controls, energy audits, and 60–80% energy savings guaranteed.',
  keywords: [
    'LED lighting wholesale', 'commercial LED lighting', 'LED lights Norcross GA',
    'DLC premium LED', 'utility rebate LED', 'LED high bay lights',
    'LED panel light', 'LED street lights', 'EV charging station',
    'energy efficiency lighting', 'ASHRAE 90.1 lighting', 'smart lighting controls',
    'lighting retrofit', 'warehouse LED lights', 'LED shop lights Atlanta',
  ],
  authors: [{ name: 'Etrenzik', url: siteUrl }],
  creator: 'Etrenzik',
  publisher: 'Etrenzik',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Etrenzik',
    title: 'Etrenzik — Wholesale LED Lighting Supply & Services | Norcross, GA',
    description: 'DLC Premium LED products, EV charging, smart controls, and energy audits. Serving businesses nationwide from Norcross, GA.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Etrenzik LED Lighting' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@etrenzik',
    creator: '@etrenzik',
    title: 'Etrenzik — Wholesale LED Lighting | Norcross, GA',
    description: 'Cut energy costs 60–80% with DLC Premium LED retrofits. In-stock inventory. Free energy audits. Norcross, GA.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: 'your-google-search-console-id',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050510',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Etrenzik',
              description: 'Wholesale LED Lighting Supply & Services',
              url: siteUrl,
              telephone: '+17705550100',
              email: 'info@etrenzik.com',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '4015 Presidential Pkwy',
                addressLocality: 'Norcross',
                addressRegion: 'GA',
                postalCode: '30071',
                addressCountry: 'US',
              },
              geo: { '@type': 'GeoCoordinates', latitude: 33.9412, longitude: -84.2135 },
              openingHoursSpecification: [
                { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '07:00', closes: '18:00' },
              ],
              sameAs: [
                'https://www.linkedin.com/company/etrenzik',
                'https://www.facebook.com/etrenzik',
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'LED Lighting Products',
                itemListElement: [
                  { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Commercial LED Panel Lights' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'LED High Bay Lights' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'LED Street Lights' } },
                  { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'EV Charging Stations' } },
                ],
              },
            }),
          }}
        />
      </head>
      <body className="bg-brand-dark text-white antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  )
}
