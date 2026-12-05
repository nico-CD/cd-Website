import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useTranslation } from "@/components/LanguageProvider";
import { motion } from "framer-motion";
import { InlineWidget } from "react-calendly";
import { DEMO_HUB_URL } from "@/data/trades";
import { CALL_COVERS } from "@/data/callCovers";

/** Close page: promise + calendly. Call covers live here. */
const Book = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const [calendlyHeight, setCalendlyHeight] = useState(700);
  const covers = CALL_COVERS[en ? "en" : "es"];

  useEffect(() => {
    const syncHeight = () => {
      setCalendlyHeight(window.innerWidth < 640 ? 980 : window.innerWidth < 768 ? 820 : 700);
    };
    syncHeight();
    window.addEventListener("resize", syncHeight);
    return () => window.removeEventListener("resize", syncHeight);
  }, []);

  const bookLine = en
    ? "Fifteen minutes. Shop app made for you. No pitch deck."
    : "Quince minutos. App de taller hecha para usted. Sin presentación de ventas.";

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground selection:bg-[#10b981]/10">
      <SEOManager
        title={en ? "Book a call" : "Agende su llamada"}
        description={bookLine}
      />
      <Navbar />

      <main
        id="main"
        tabIndex={-1}
        className="relative overflow-hidden bg-background pb-20 pt-24 sm:pt-28"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 40% at 50% 0%, rgba(16,185,129,0.18), transparent 55%), radial-gradient(ellipse 35% 50% at 100% 30%, rgba(16,185,129,0.08), transparent 50%), linear-gradient(180deg, #07090c 0%, #0a0d11 40%, #07090c 100%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
          aria-hidden
        />

        <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:sticky lg:top-28"
          >
            <h1 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white sm:text-5xl md:text-6xl">
              {en ? (
                <>
                  Book your{" "}
                  <span className="text-[#10b981]">call</span>
                </>
              ) : (
                <>
                  Agende su{" "}
                  <span className="text-[#10b981]">llamada</span>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-md text-lg font-medium leading-relaxed text-zinc-300">
              {bookLine}
            </p>

            <ul className="mt-10 space-y-3">
              {covers.map((c) => (
                <li
                  key={c.n}
                  className="rounded-lg border border-white/12 bg-white/[0.03] px-5 py-5"
                >
                  <p className="text-base font-bold uppercase tracking-wide text-white md:text-lg">
                    {c.title.replace(/\.$/, "")}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-zinc-300 md:text-[1.05rem]">
                    {c.body}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#09090b] leading-[0] shadow-[0_24px_60px_-28px_rgba(16,185,129,0.35)] [&_iframe]:block">
              <InlineWidget
                url={`https://calendly.com/nico-carrillodynamics/15-minute-strategy-session?hide_event_type_details=1&hide_gdpr_banner=1&locale=${lang}`}
                styles={{
                  height: `${calendlyHeight}px`,
                  minWidth: "100%",
                  width: "100%",
                  border: "none",
                  overflow: "hidden",
                }}
                pageSettings={{
                  backgroundColor: "09090b",
                  hideEventTypeDetails: true,
                  hideLandingPageDetails: true,
                  primaryColor: "10b981",
                  textColor: "ffffff",
                }}
              />
            </div>

            <p className="mt-6 text-center text-sm text-zinc-400 lg:text-left">
              {en ? "Not ready?" : "¿No está listo?"}{" "}
              <a
                href={DEMO_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-zinc-200 underline-offset-4 hover:text-[#10b981] hover:underline"
              >
                {en ? "Try a demo first" : "Pruebe un demo primero"}
              </a>
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Book;
