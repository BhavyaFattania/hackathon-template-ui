import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen w-full min-w-screen overflow-x-hidden">
      <Navbar />
      <main className="flex-1 w-full min-w-screen">{children}</main>
      <Footer />
    </div>
  );
}
