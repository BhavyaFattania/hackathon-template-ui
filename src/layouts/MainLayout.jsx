import { NavbarMenu } from "@/components/ui/navbar-menu";

import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen w-full min-w-screen overflow-x-hidden">
      <NavbarMenu
  items={[
    { label: "Home", children: <a href="/">Overview</a> },
    { label: "Features", children: <a href="#features">Our Features</a> },
    { label: "Login", children: <a href="/login">Sign In</a> },
  ]}
/>
      <main className="flex-1 w-full min-w-screen">{children}</main>
      <Footer />
    </div>
  );
}
