import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import LiveTry from "@/components/sections/LiveTry";
import OfferSection from "@/components/sections/OfferSection";
import HowItWorks from "@/components/sections/HowItWorks";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useLocation } from "react-router-dom";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (
      location.hash === "#try" ||
      location.hash === "#engines" ||
      location.hash === "#engineering-breakdown" ||
      location.hash === "#offer"
    ) {
      const id = location.hash === "#offer" ? "offer" : "try";
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-[#07090c] font-sans text-foreground selection:bg-[#10b981]/10 overflow-x-hidden">
      <SEOManager />
      <Navbar />

      <main id="main" tabIndex={-1} className="bg-[#07090c]">
        <Hero />
        <LiveTry />
        <OfferSection />
        <HowItWorks />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
