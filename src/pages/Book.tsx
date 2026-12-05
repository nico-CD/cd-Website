import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useTranslation } from "@/components/LanguageProvider";
import { motion } from "framer-motion";
import { InlineWidget } from "react-calendly";
import { DEMO_HUB_URL } from "@/data/trades";
import { CALL_COVERS } from "@/data/callCovers";

/** Close page: promise + calendly. Full call covers live on /systems. */
const Book = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const [calendlyHeight, setCalendlyHeight] = useState(700);
  const covers = CALL_COVERS[en ? "en" : "es"];

  useEffect(() => {
    const syncHeight = () => {
      setCalendlyHeight(window.innerWidth < 640 ? 980 : window.innerWidth < 768 ? 820 : 720);
    };
    syncHeight();
    window.addEventListener("resize", syncHeight);
    return () => window.removeEventListener("resize", syncHeight);
  }, []);

  const bookLine = en
    ? "Fifteen minutes. One shop app for your trade. No pitch deck."
    : "Quince minutos. Una app de taller para su oficio. Sin presentación de ventas.";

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
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#10b981]">
              {en ? "15 minutes" : "15 minutos"}
            </p>
            <h1 className="mt-4 font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white sm:text-5xl md:text-6xl">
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

            <ol className="mt-10 space-y-3">
              {covers.map((c) => (
                <li
                  key={c.n}
                  className="flex gap-4 rounded-lg border border-white/12 bg-white/[0.03] px-4 py-4"
                >
                  <span className="font-mono text-sm font-bold text-[#10b981]">{c.n}</span>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wide text-white">{c.title.replace(/\.$/, "")}</p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">{c.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-6 text-sm text-zinc-500">
              <Link to="/systems" className="text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline">
                {en ? "See what you get" : "Vea qué obtiene"}
              </Link>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="relative"
          >
            <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-b from-[#10b981]/35 via-[#10b981]/10 to-transparent opacity-80 blur-sm" />
            <div className="relative overflow-hidden rounded-2xl border border-[#10b981]/35 bg-[#09090b] shadow-[0_40px_100px_-40px_rgba(16,185,129,0.55)]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                  {en ? "Pick a slot" : "Elija un horario"}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#10b981]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10b981]" />
                  {en ? "Live" : "En vivo"}
                </span>
              </div>
              <div className="leading-[0] [&_iframe]:block">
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
