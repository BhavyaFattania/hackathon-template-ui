export default function Footer() {
  return (
    <footer className="w-full bg-black/20 backdrop-blur-sm shadow mt-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between">
        <p className="text-gray-300 text-sm">
          © {new Date().getFullYear()} Hackathon Template. All rights reserved.
        </p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a
            href="#"
            className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}