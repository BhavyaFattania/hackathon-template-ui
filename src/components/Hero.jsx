export default function Hero() {
  return (
    <section className="w-full py-20 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-6xl text-center px-4">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Build Fast at Hackathons 🚀
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-neutral-600 dark:text-neutral-300 mb-8 leading-relaxed">
          A pre-built UI template with all the essential components you need to ship your next hackathon project faster than ever.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#features"
            className="inline-flex items-center px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 font-semibold"
          >
            Get Started
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="https://github.com"
            className="inline-flex items-center px-8 py-4 border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all duration-200 font-semibold"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}