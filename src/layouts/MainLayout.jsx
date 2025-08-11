import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ScrollProgress } from "@/components/ui/scroll-progress"; // adjust path if needed

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen w-full bg-transparent">
      <ScrollProgress className="bg-gradient-to-r from-purple-500 to-blue-500 z-[9999]" />
      
      <div className="w-full py-4 bg-transparent">
        <Navbar />
      </div>

      <main className="flex-1 w-full bg-transparent">{children}</main>

      <Footer />
    </div>
  );
}
