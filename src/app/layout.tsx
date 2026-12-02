import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteUrl = 'https://www.ronaldgustavo.my.id';

export const metadata: Metadata = {
  title: {
    default: 'Ronald Gustavo | Senior Frontend Engineer',
    template: '%s | Ronald Gustavo',
  },
  description:
    'Section Head Frontend Engineer building scalable React & Next.js web platforms, offline-first React Native apps, and 10+ Google Play products.',
  keywords: [
    'Senior Frontend Engineer',
    'Section Head Frontend Engineer',
    'Frontend Architect',
    'React Developer Indonesia',
    'React Native Developer',
    'Next.js',
    'TypeScript',
    'Expo',
    'Vue.js',
    'Nuxt',
    'Flutter',
    'Ronald Gustavo',
  ],
  authors: [{ name: 'Ronald Gustavo', url: siteUrl }],
  creator: 'Ronald Gustavo',
  publisher: 'Ronald Gustavo',
  applicationName: 'Ronald Gustavo Portfolio',
  category: 'technology',
  metadataBase: new URL(siteUrl),
  referrer: 'origin-when-cross-origin',
  alternates: { canonical: siteUrl },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: '/favicon/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      {
        url: '/favicon/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        url: '/favicon/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
    shortcut: '/favicon.ico',
    apple: [
      {
        url: '/favicon/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  appleWebApp: {
    title: 'Ronald Gustavo',
    capable: true,
    statusBarStyle: 'black-translucent',
  },
  verification: {
    google: '57YNAWSLZKQK7DFE8nkn6sX2LpBanYVZ6EAPUdYK6yA',
  },
  openGraph: {
    type: 'profile',
    firstName: 'Ronald',
    lastName: 'Gustavo',
    username: 'RonaldGustavo',
    locale: 'en_US',
    alternateLocale: ['id_ID'],
    url: siteUrl,
    siteName: 'Ronald Gustavo | Senior Frontend Engineer',
    title: 'Ronald Gustavo | Senior Frontend Engineer',
    description:
      'Section Head Frontend Engineer building scalable React & Next.js web platforms, offline-first React Native apps, and 10+ Google Play products.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ronald Gustavo | Senior Frontend Engineer',
    description:
      'Section Head Frontend Engineer building scalable React & Next.js web platforms, offline-first React Native apps, and 10+ Google Play products.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#09090b',
  colorScheme: 'dark',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Ronald Gustavo',
      url: siteUrl,
      image: `${siteUrl}/assets/image/profile-ronald.webp`,
      jobTitle: 'Section Head Frontend Engineer',
      worksFor: {
        '@type': 'Organization',
        name: 'PT. Depoguna Bangunan Online',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Binus University',
      },
      description:
        'Senior Frontend Engineer specializing in React, Next.js, TypeScript, React Native, Expo, Vue.js, Nuxt, Flutter, and Node.js.',
      email: 'mailto:ronaldgustavo.rg@gmail.com',
      sameAs: [
        'https://github.com/RonaldGustavo',
        'https://www.linkedin.com/in/ronald-gustavo-s-kom-369a4820a/',
        'https://play.google.com/store/apps/dev?id=5727526072266179581',
      ],
      knowsAbout: [
        'Frontend Architecture',
        'React',
        'Next.js',
        'TypeScript',
        'React Native',
        'Expo',
        'Vue.js',
        'Nuxt',
        'Flutter',
        'Node.js',
        'GraphQL',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Ronald Gustavo | Senior Frontend Engineer',
      description:
        'Portfolio of Ronald Gustavo, Section Head Frontend Engineer specializing in web and cross-platform mobile architecture.',
      author: {
        '@id': `${siteUrl}/#person`,
      },
      inLanguage: 'en-US',
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: 'Ronald Gustavo | Senior Frontend Engineer',
      mainEntity: {
        '@id': `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${plusJakarta.variable} ${jetbrainsMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950 focus:outline-none"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
