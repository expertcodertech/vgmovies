export default function Home() {
  const languages = [
    "Hindi",
    "Punjabi",
    "Marathi",
    "Tamil",
    "Telugu",
    "Malayalam",
    "English",
    "Hindi Dubbed",
    "Dual Audio",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Sticky with proper safe area */}
      <header className="sticky top-0 z-50 border-b border-gray-300 bg-white/95 shadow-sm backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h1 className="text-xl font-bold text-emerald-700 sm:text-2xl">
              Vegamovies
            </h1>
            <a
              href="https://vegamovies.mq/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 active:scale-95"
              aria-label="Visit Vegamovies Official Website"
            >
              Visit Website
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Hero - Content-first with strong hierarchy */}
        <section className="bg-gradient-to-b from-emerald-50 via-white to-gray-50 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="mb-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Vegamovies: The Best Free Site for Movie Lovers
            </h2>
            <p className="mb-4 text-xl font-medium text-gray-800 sm:text-2xl">
              Download Bollywood And South Indian Hindi Dubbed Movies For Free
            </p>
            <p className="mb-8 text-base text-gray-700 sm:text-lg">
              9xmovies • Katmoviehd • Filmyzilla • 480p • 720p • 1080p • 4K • HEVC x265 • Dual Audio
            </p>
            <a
              href="https://vegamovies.mq/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-emerald-700 px-10 py-3.5 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:bg-emerald-800 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 active:scale-95"
              aria-label="Download Movies from Vegamovies"
            >
              Download Movies Now →
            </a>
          </div>
        </section>

        {/* Article Content - 8dp spacing rhythm */}
        <article className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
          {/* Overview */}
          <section className="mb-16">
            <h3 className="mb-6 text-3xl font-bold text-gray-900">
              Brief Overview of Vegamovies Website
            </h3>
            <div className="space-y-6 text-lg leading-relaxed text-gray-800">
              <p>
                Vegamovies is a premier destination for movie enthusiasts across India
                and beyond, offering an extensive collection of Bollywood, Hollywood, and
                South Indian Hindi Dubbed movies. As a top alternative to 9xmovies,
                Katmoviehd, and Filmyzilla, Vegamovies provides comprehensive access to
                the latest releases in multiple quality formats.
              </p>
              <p>
                The platform stands out with its vast library of movies across diverse
                languages, catering to viewers from different linguistic backgrounds. You
                can find movies in{" "}
                <strong className="font-semibold text-gray-900">
                  Hindi, Punjabi, Marathi, Tamil, Telugu, Malayalam, and English
                </strong>
                . Vegamovies also offers an extensive collection of Hindi Dubbed movies
                and Dual Audio films, making international content accessible to a wider
                audience with high-quality subtitles and audio tracks.
              </p>
            </div>
          </section>

          {/* Key Features - Card grid with proper contrast */}
          <section className="mb-16">
            <h3 className="mb-8 text-3xl font-bold text-gray-900">
              Why Vegamovies Stands Out
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border-2 border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-200 hover:shadow-md">
                <div className="mb-4 text-4xl" role="img" aria-label="Free">
                  🆓
                </div>
                <h4 className="mb-3 text-xl font-semibold text-gray-900">
                  100% Free Access
                </h4>
                <p className="text-base leading-relaxed text-gray-700">
                  Unlike subscription-based streaming platforms, Vegamovies offers
                  completely free access to thousands of movies and TV shows without any
                  hidden charges or monthly fees.
                </p>
              </div>
              <div className="rounded-xl border-2 border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-200 hover:shadow-md">
                <div className="mb-4 text-4xl" role="img" aria-label="Quality">
                  💎
                </div>
                <h4 className="mb-3 text-xl font-semibold text-gray-900">
                  Multiple Quality Options
                </h4>
                <p className="text-base leading-relaxed text-gray-700">
                  Download movies in various quality formats including 480p, 720p, 1080p,
                  4K, and HEVC x265 compression for optimal storage and viewing
                  experience.
                </p>
              </div>
              <div className="rounded-xl border-2 border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-200 hover:shadow-md">
                <div className="mb-4 text-4xl" role="img" aria-label="Library">
                  📚
                </div>
                <h4 className="mb-3 text-xl font-semibold text-gray-900">
                  Vast Content Library
                </h4>
                <p className="text-base leading-relaxed text-gray-700">
                  Access an enormous collection of Bollywood, Hollywood, South Indian
                  movies, Netflix originals, Amazon Prime series, and international web
                  series across all genres.
                </p>
              </div>
              <div className="rounded-xl border-2 border-gray-200 bg-white p-6 shadow-sm transition-all hover:border-emerald-200 hover:shadow-md">
                <div className="mb-4 text-4xl" role="img" aria-label="Fast">
                  ⚡
                </div>
                <h4 className="mb-3 text-xl font-semibold text-gray-900">
                  Fast & Easy Downloads
                </h4>
                <p className="text-base leading-relaxed text-gray-700">
                  Multiple download mirrors including Google Drive, Mega, and other
                  reliable hosting services ensure quick and hassle-free movie downloads.
                </p>
              </div>
            </div>
          </section>

          {/* Streaming Comparison */}
          <section className="mb-16">
            <h3 className="mb-8 text-3xl font-bold text-gray-900">
              How Vegamovies Compares to Premium Streaming Services
            </h3>
            <div className="space-y-6 text-lg leading-relaxed text-gray-800">
              <p>
                In recent years, streaming services have transformed the entertainment
                landscape, offering on-demand access to movies and TV shows. However,
                the proliferation of multiple platforms has created new challenges for
                consumers who want comprehensive access to content.
              </p>
              <div className="my-8 rounded-xl border-2 border-emerald-300 bg-emerald-50 p-6">
                <h4 className="mb-4 text-xl font-semibold text-emerald-900">
                  Challenges with Paid Streaming Platforms
                </h4>
                <ul className="space-y-3 text-base text-gray-800">
                  <li className="flex gap-3">
                    <span className="text-emerald-600">•</span>
                    <span>
                      <strong className="font-semibold text-gray-900">
                        Multiple Subscriptions Required:
                      </strong>{" "}
                      Need separate subscriptions for Netflix, Amazon Prime, Disney+,
                      and more
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-600">•</span>
                    <span>
                      <strong className="font-semibold text-gray-900">
                        Geographic Content Restrictions:
                      </strong>{" "}
                      Many titles unavailable in certain regions due to licensing
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-600">•</span>
                    <span>
                      <strong className="font-semibold text-gray-900">
                        Rising Monthly Costs:
                      </strong>{" "}
                      Subscription prices continuously increasing across all platforms
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-600">•</span>
                    <span>
                      <strong className="font-semibold text-gray-900">
                        Limited Offline Access:
                      </strong>{" "}
                      Downloaded content expires and requires active subscription
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Best Choice Section - Left border accent */}
          <section className="mb-16">
            <h3 className="mb-8 text-3xl font-bold text-gray-900">
              Why Vegamovies is the Best Choice for Free Movie Downloads
            </h3>
            <div className="space-y-4">
              {[
                {
                  title: "1. High-Definition Quality (480p to 4K)",
                  desc: "Vegamovies offers multiple quality options from 480p for mobile devices to 4K UHD for premium viewing. The platform also provides HEVC x265 encoded files for better compression without quality loss.",
                },
                {
                  title: "2. User-Friendly Interface & Navigation",
                  desc: "Clean, intuitive design with organized categories, advanced filters, and powerful search functionality. Find movies by genre, language, release year, quality, and popularity within seconds.",
                },
                {
                  title: "3. No Registration or Sign-Up Required",
                  desc: "Start downloading movies immediately without creating accounts, verifying email addresses, or providing personal information. Your privacy is protected.",
                },
                {
                  title: "4. Extensive Genre & Language Selection",
                  desc: "Comprehensive library spanning action, romance, comedy, horror, thriller, sci-fi, documentaries, and more. Content available in 9+ languages including regional cinema.",
                },
                {
                  title: "5. Regular Updates with Latest Releases",
                  desc: "New movies and web series added daily. Access the latest Bollywood releases, Hollywood blockbusters, and trending Netflix/Amazon Prime originals shortly after their release.",
                },
                {
                  title: "6. Dual Audio & Hindi Dubbed Options",
                  desc: "Extensive collection of Hollywood and South Indian movies with Hindi dubbing and dual audio tracks. Watch international content in your preferred language.",
                },
                {
                  title: "7. Multiple Download Mirrors",
                  desc: "Choose from various download servers including Google Drive, Mega, and other reliable hosting services. If one link fails, alternative mirrors are always available.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="rounded-r-xl border-l-4 border-emerald-600 bg-white p-6 shadow-sm"
                >
                  <h4 className="mb-2 text-lg font-semibold text-gray-900">
                    {item.title}
                  </h4>
                  <p className="text-base leading-relaxed text-gray-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Content Categories */}
          <section className="mb-16">
            <h3 className="mb-8 text-3xl font-bold text-gray-900">
              What You Can Download on Vegamovies
            </h3>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  emoji: "🎬",
                  label: "Bollywood Movies",
                  desc: "Latest Hindi films and classics",
                },
                {
                  emoji: "🎥",
                  label: "Hollywood Movies",
                  desc: "English films with Hindi audio",
                },
                {
                  emoji: "🎭",
                  label: "South Indian Cinema",
                  desc: "Tamil, Telugu, Malayalam films",
                },
                {
                  emoji: "📺",
                  label: "Web Series",
                  desc: "Netflix, Prime, Hotstar originals",
                },
                {
                  emoji: "🌍",
                  label: "International Films",
                  desc: "Korean, Japanese, European movies",
                },
                {
                  emoji: "🎪",
                  label: "TV Shows",
                  desc: "Popular television series",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl border-2 border-gray-200 bg-white p-5 text-center shadow-sm transition-all hover:border-emerald-200 hover:shadow-md"
                >
                  <div className="mb-3 text-4xl" role="img" aria-label={item.label}>
                    {item.emoji}
                  </div>
                  <h4 className="mb-2 text-lg font-semibold text-gray-900">
                    {item.label}
                  </h4>
                  <p className="text-sm text-gray-700">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="my-16 rounded-xl border-2 border-emerald-300 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 p-8 text-center shadow-md sm:p-12">
            <h3 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Ready to Start Downloading?
            </h3>
            <p className="mb-8 text-lg leading-relaxed text-gray-800">
              Explore Vegamovies and access a massive library of movies, web series, and
              TV shows, all available to download for free. Whether you're a fan of
              Bollywood masala, Hollywood action, or South Indian drama, there's
              something for everyone.
            </p>
            <a
              href="https://vegamovies.mq/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-emerald-700 px-12 py-4 text-lg font-semibold text-white shadow-lg transition-all hover:scale-105 hover:bg-emerald-800 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2 active:scale-95"
            >
              Visit Vegamovies Website →
            </a>
          </section>

          {/* Languages - Touch-friendly tags */}
          <section className="mb-16">
            <h3 className="mb-6 text-3xl font-bold text-gray-900">
              Available Languages
            </h3>
            <div className="flex flex-wrap gap-3">
              {languages.map((lang, i) => (
                <span
                  key={i}
                  className="inline-flex min-h-[36px] items-center rounded-full border-2 border-emerald-300 bg-emerald-100 px-5 py-2 text-sm font-semibold text-emerald-900"
                >
                  {lang}
                </span>
              ))}
            </div>
          </section>

          {/* Quality Options */}
          <section className="mb-16">
            <h3 className="mb-6 text-3xl font-bold text-gray-900">
              Download Quality Options
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {["480p", "720p", "1080p", "4K UHD", "HEVC x265"].map((quality, i) => (
                <div
                  key={i}
                  className="rounded-lg border-2 border-emerald-300 bg-emerald-50 px-4 py-3 text-center font-semibold text-emerald-900"
                >
                  {quality}
                </div>
              ))}
            </div>
          </section>

          {/* Disclaimer - Proper warning styling */}
          <section className="rounded-xl border-2 border-amber-400 bg-amber-50 p-6 shadow-sm">
            <div className="flex gap-3">
              <span className="text-2xl" role="img" aria-label="Warning">
                ⚠️
              </span>
              <div>
                <h4 className="mb-2 text-lg font-semibold text-amber-900">
                  Important Legal Notice
                </h4>
                <p className="text-base leading-relaxed text-gray-800">
                  Vegamovies operates in a legally ambiguous area, providing access to
                  copyrighted content without proper authorization from content creators
                  and distributors. While the platform is free to use, it may expose
                  users to potential legal risks, intrusive advertisements, or malicious
                  links. We recommend supporting content creators through official
                  channels. Use this platform at your own discretion and risk.
                </p>
              </div>
            </div>
          </section>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <a
            href="https://vegamovies.mq/"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-4 inline-block text-2xl font-bold text-emerald-700 transition-colors hover:text-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:ring-offset-2"
          >
            Vegamovies
          </a>
          <p className="mb-2 text-base text-gray-700">
            Your ultimate destination for downloading movies and web series in HD quality.
          </p>
          <p className="text-sm text-gray-600">
            © 2026 Vegamovies. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
