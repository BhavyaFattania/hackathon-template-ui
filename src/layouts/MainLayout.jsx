import React, { useState } from "react";
import { MenuItem, Menu, HoveredLink } from "../components/UI/navbar-menu.jsx";
import Footer from "../components/Footer";

function NavbarDemo() {
  const [active, setActive] = useState(null);
  
  return (
    <div className="relative w-full flex items-center justify-center">
      <Menu setActive={setActive}>
        <MenuItem setActive={setActive} active={active} item="Home" to="/">
        </MenuItem>
    
        <MenuItem setActive={setActive} active={active} item="Features" to="/#features">
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="Login" to="/login">
        </MenuItem>
        <MenuItem setActive={setActive} active={active} item="Sign Up" to="/signup">
        </MenuItem>
      </Menu>
    </div>
  );
}

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen w-full bg-gray-50 dark:bg-gray-900">
      <div className="w-full py-4">
        <NavbarDemo />
      </div>
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}