import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Plus_Jakarta_Sans, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { getDomains, getCourses } from '@/lib/store';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ARVRMotionGraphicsEffect } from '@/components/ui/ARVRMotionGraphicsEffect';
import { SVGatorAnimatedPatternBackground } from '@/components/ui/SVGatorAnimatedPatternBackground';
import { GeminiChatbot } from '@/components/chat/GeminiChatbot';

const font = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
});
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  preload: false,
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://apex-tech-institute.onrender.com'),
  title: 'Apex Tech Institute | Modern EdTech & Career Mastery Platform',
  description: 'Accelerate your tech career with flagship courses in Full Stack Web Development, Data Science, AI/ML, Cloud DevOps, Cybersecurity, and UI/UX Design with 100% placement support.',
  keywords: ['training institute', 'full stack course', 'data science bootcamp', 'devops course', 'placement guarantee', 'edtech platform', 'Apex Tech Institute', 'IT training Bangalore'],
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title: 'Apex Tech Institute | Modern EdTech & Career Mastery Platform',
    description: 'Industry-focused training programs designed to help students build practical skills, gain confidence and prepare for real-world tech careers.',
    url: 'https://apex-tech-institute.onrender.com',
    siteName: 'Apex Tech Institute',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Apex Tech Institute | Modern EdTech & Career Mastery Platform',
    description: 'Industry-focused training programs designed to help students build practical skills, gain confidence and prepare for real-world tech careers.',
  },
  verification: {
    google: 'GnSTAdvKVbqk_5kyxA0NSgyJwMRGtg_dqgX_TDaiMaU',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [domains, featuredCourses] = await Promise.all([
    getDomains(),
    getCourses({ featuredOnly: true }),
  ]);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'Apex Tech Institute',
    url: 'https://apex-tech-institute.onrender.com',
    logo: 'https://apex-tech-institute.onrender.com/logo.png',
    description: 'Premier EdTech & Career Mastery Institute offering job-oriented training in 10 major career domains.',
    telephone: '+919876543210',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Apex Tower, Outer Ring Road, HSR Layout',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      postalCode: '560102',
      addressCountry: 'IN',
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className={`${font.variable} ${spaceGrotesk.variable} ${font.className} min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased relative`}>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3FHC7K8PGY"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3FHC7K8PGY');
          `}
        </Script>
        <ARVRMotionGraphicsEffect />
        <SVGatorAnimatedPatternBackground />
        <Navbar domains={domains} featuredCourses={featuredCourses} />
        <main className="flex-1 relative z-[1]">{children}</main>
        <Footer />
        <GeminiChatbot />
      </body>
    </html>
  );
}
