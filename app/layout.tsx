import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vegamovies | Download Bollywood And South Indian Hindi Dubbed Movies For Free , 9xmovies, Katmoviehd, Filmyzilla",
  description: "Vegamovies - Download Bollywood, Hollywood, and South Indian Hindi Dubbed Movies for free. Get 480p, 720p, 1080p, 4K movies with dual audio. Also find 9xmovies, Katmoviehd, Filmyzilla content.",
  keywords: [
    "vegamovies",
    "vegamovies download",
    "vegamovies nl",
    "vegamovies 2026",
    "vegamovies official",
    "9xmovies",
    "katmoviehd",
    "filmyzilla",
    "bollywood movies download",
    "hollywood movies download",
    "south indian movies",
    "hindi dubbed movies",
    "tamil movies download",
    "telugu movies download",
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
  authors: [{ name: "VegaMovies Team", url: "https://vegamovies.mq" }],
  creator: "VegaMovies",
  publisher: "VegaMovies",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://vegamoviesnl.info"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vegamoviesnl.info",
    siteName: "Vegamovies",
    title: "Vegamovies | Download Bollywood And South Indian Hindi Dubbed Movies For Free",
    description: "Download Bollywood, Hollywood, and South Indian Hindi Dubbed movies for free. 480p, 720p, 1080p, 4K with dual audio. 9xmovies, Katmoviehd, Filmyzilla alternative.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vegamovies - Free Movie Download Site",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vegamovies | Download Bollywood And South Indian Hindi Dubbed Movies For Free",
    description: "Download latest movies in HD quality for free. Bollywood, Hollywood, South Indian Hindi Dubbed movies, web series with dual audio.",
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
    google: "G-356X8QV7ET",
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
        {/* Google Analytics */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-356X8QV7ET"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-356X8QV7ET');
            `,
          }}
        />
        
        <link rel="canonical" href="https://vegamoviesnl.info" />
        <link rel="alternate" type="application/rss+xml" title="Vegamovies RSS Feed" href="https://vegamoviesnl.info/rss.xml" />
        <meta name="theme-color" content="#10b981" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Vegamovies" />
        
        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Vegamovies",
              "url": "https://vegamoviesnl.info",
              "logo": "https://vegamoviesnl.info/logo.png",
              "description": "Free movie download site for Bollywood, Hollywood, and South Indian Hindi Dubbed movies",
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
              "name": "Vegamovies",
              "url": "https://vegamoviesnl.info",
              "description": "Download latest Bollywood, Hollywood, and South Indian Hindi Dubbed movies in HD quality",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://vegamoviesnl.info/search?q={search_term_string}",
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
              "headline": "Vegamovies: The Best Free Site for Movie Lovers",
              "description": "Comprehensive guide to Vegamovies - Download Bollywood, Hollywood, and South Indian Hindi Dubbed movies in HD quality",
              "author": {
                "@type": "Organization",
                "name": "Vegamovies Team",
              },
              "publisher": {
                "@type": "Organization",
                "name": "Vegamovies",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://vegamoviesnl.info/logo.png",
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
                  "item": "https://vegamoviesnl.info",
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
