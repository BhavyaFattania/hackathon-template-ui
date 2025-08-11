import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import LoginPage from "@/pages/Login";
import SignupPage from "@/pages/Signup";
import { VantaWavesBackground } from "@/components/UI/VantaWavesBackground";

function HomePage() {
  return (
    <MainLayout>
      <Hero />
      <Features />
    </MainLayout>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Vanta Waves Background - Fixed positioning */}
      <VantaWavesBackground 
        style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          width: '100vw', 
          height: '100vh', 
          zIndex: -1 
        }}
        waveHeight={25}
        waveSpeed={1.2}
        color={0x000000}
        shininess={40}
        zoom={0.75}
      />
      
      {/* App Content - Ensure full coverage */}
      <div className="relative z-10 min-h-screen">
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
          </Routes>
        </Router>
      </div>
    </div>
  );
}