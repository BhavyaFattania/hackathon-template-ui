import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full bg-white dark:bg-gray-900 shadow">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-lg font-bold text-gray-900 dark:text-white">
          Hackathon Template
        </Link>
        <div className="flex space-x-6">
          <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">
            Home
          </Link>
          <Link to="/features" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">
            Features
          </Link>
          <Link to="/login" className="text-gray-700 dark:text-gray-300 hover:text-blue-600">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}
