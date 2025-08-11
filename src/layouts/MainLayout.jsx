import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen w-full bg-transparent">
      {/* Navbar */}
      <div className="w-full py-4">
        <Navbar />
      </div>

      {/* Page Content */}
      <main className="flex-1 w-full bg-transparent">{children}</main>

      {/* Footer */}
      <Footer />
    </div>
  );
}