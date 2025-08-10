export default function Hero() {
  return (
    <section className="w-full py-20 flex items-center justify-center">
      <div className="w-full max-w-6xl text-center px-4">
        <h1 className="text-5xl font-bold mb-6">
          Build Fast at Hackathons 🚀
        </h1>
        <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 mb-6">
          A pre-built UI template with all the essential components you need.
        </p>
        <a
          href="#features"
          className="inline-block px-6 py-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
        >
          Get Started
        </a>
      </div>
    </section>
  );
}
