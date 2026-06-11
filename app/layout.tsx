import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VegaMovies - Download Latest Bollywood, Hollywood & South Indian Movies in HD | Free Movie Download Site 2026",
  description: "VegaMovies is the best free movie download site for Bollywood, Hollywood, South Indian movies, and web series in HD quality. Download 480p, 720p, 1080p, 4K movies with dual audio and Hindi dubbed options. No registration required.",
  keywords: [
    "vegamovies",
    "vegamovies download",
    "vegamovies movies",
    "vegamovies 2026",
    "vegamovies nl",
    "vegamovies official",
    "bollywood movies download",
    "hollywood movies download",
    "south indian movies",
    "tamil movies download",
    "telugu movies download",
    "hindi dubbed movies",
    "dual audio movies",
    "web series download",
    "netflix series download",
    "amazon prime movies",
    "720p movies download",
    "1080p movies download",
    "4k movies download",
    "hevc x265 movies",
    "free movie download",
    "latest movies 2026",
    "punjabi movies download",
    "malayalam movies download",
    "marathi movies download",
    "hd movies download",
    "movie download site",
  ],
  authors: [{ name: "VegaMovies Team", url: "https://vegamovies.nz" }],
  creator: "VegaMovies",
  publisher: "VegaMovies",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://vegamovies.nz"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vegamovies.nz",
    siteName: "VegaMovies",
    title: "VegaMovies - Free Movie Download Site | Bollywood, Hollywood, South Indian Movies",
    description: "Download latest Bollywood, Hollywood, and South Indian movies in HD quality. Free movie downloads in 480p, 720p, 1080p, 4K with Hindi dubbed and dual audio options.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VegaMovies - Free Movie Download Site",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VegaMovies - Free Movie Download Site | Bollywood, Hollywood Movies",
    description: "Download latest movies in HD quality for free. Bollywood, Hollywood, South Indian movies, web series with dual audio.",
    images: ["/twitter-image.jpg"],
    creator: "@vegamovies",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    other: {
      "msvalidate.01": "your-bing-verification-code",
    },
  },
  category: "entertainment",
  classification: "Movies & Entertainment",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://vegamovies.nz" />
        <meta name="theme-color" content="#10b981" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="VegaMovies" />
        
        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "VegaMovies",
              "url": "https://vegamovies.nz",
              "logo": "https://vegamovies.nz/logo.png",
              "description": "Free movie download site for Bollywood, Hollywood, and South Indian movies",
              "sameAs": [
                "https://twitter.com/vegamovies",
                "https://facebook.com/vegamovies",
                "https://instagram.com/vegamovies",
              ],
            }),
          }}
        />
        
        {/* Structured Data - WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "VegaMovies",
              "url": "https://vegamovies.nz",
              "description": "Download latest Bollywood, Hollywood, and South Indian movies in HD quality",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://vegamovies.nz/search?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        
        {/* Structured Data - Article */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": "VegaMovies: The Best Free Site for Movie Lovers",
              "description": "Comprehensive guide to VegaMovies - Download Bollywood, Hollywood, and South Indian movies in HD quality",
              "author": {
                "@type": "Organization",
                "name": "VegaMovies Team",
              },
              "publisher": {
                "@type": "Organization",
                "name": "VegaMovies",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://vegamovies.nz/logo.png",
                },
              },
              "datePublished": "2026-01-01",
              "dateModified": "2026-06-12",
            }),
          }}
        />
        
        {/* Structured Data - BreadcrumbList */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://vegamovies.nz",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-white text-gray-900 antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
