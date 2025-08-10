export default function Footer() {
  return (
    <footer className="w-full bg-white dark:bg-gray-900 shadow mt-12">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between">
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          © {new Date().getFullYear()} Hackathon Template. All rights reserved.
        </p>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <a
            href="#"
            className="text-gray-600 dark:text-gray-300 hover:text-blue-500"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-gray-600 dark:text-gray-300 hover:text-blue-500"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
