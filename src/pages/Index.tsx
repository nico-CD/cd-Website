import React, { useEffect, Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useLocation } from "react-router-dom";

// Lazy load below-the-fold components
const OfferSection = React.lazy(() => import("@/components/sections/OfferSection"));
const HowItWorks = React.lazy(() => import("@/components/sections/HowItWorks"));
const VideoGate = React.lazy(() => import("@/components/sections/VideoGate"));

const Index = () => {
    const location = useLocation();

    useEffect(() => {
        if (location.hash === '#engines' || location.hash === '#engineering-breakdown') {
            const timer = setTimeout(() => scrollToEngines(), 500);
            return () => clearTimeout(timer);
        }
    }, [location.hash]);

    const scrollToEngines = () => {
        const el = document.getElementById('engines');
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className="min-h-screen bg-[#07090c] text-foreground selection:bg-[#10b981]/10 font-sans overflow-x-hidden transition-colors duration-300">
            <SEOManager />
            <Navbar />

            <main id="main" tabIndex={-1} className="bg-[#07090c]">
            <Hero />
            <Suspense fallback={<div className="min-h-[40vh] bg-[#07090c]" />}>
                <OfferSection />
                <HowItWorks />
                <VideoGate />
            </Suspense>
            </main>

            <Footer />
        </div>
    );
};

export default Index;
