export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 mt-10">
      <div className="container text-center p-4 text-sm text-gray-500">
        © {new Date().getFullYear()} HackathonUI. All rights reserved.
      </div>
    </footer>
  );
}
