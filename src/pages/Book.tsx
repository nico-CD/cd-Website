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

/** Close page only: short promise → calendly. Full call covers live on /systems. */
const Book = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const [calendlyHeight, setCalendlyHeight] = useState(700);
  const covers = CALL_COVERS[en ? "en" : "es"];

  useEffect(() => {
    const syncHeight = () => {
      setCalendlyHeight(window.innerWidth < 640 ? 920 : window.innerWidth < 768 ? 780 : 655);
    };
    syncHeight();
    window.addEventListener("resize", syncHeight);
    return () => window.removeEventListener("resize", syncHeight);
  }, []);

  const bookLine = en
    ? "Fifteen minutes. One system for your shop. No pitch deck."
    : "Quince minutos. Un sistema para su taller. Sin presentación de ventas.";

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
        className="relative flex min-h-screen flex-col items-center overflow-hidden bg-background px-4 pb-24 pt-28 sm:px-6"
      >
        <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#10b981]/12 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto mb-8 w-full max-w-4xl px-2 text-center"
        >
          <h1 className="font-display text-5xl font-black uppercase leading-[1.05] tracking-normal text-foreground sm:text-6xl md:text-7xl">
            {en ? "Book your" : "Agende su"}{" "}
            <span className="text-[#10b981]">{en ? "15-min call" : "llamada de 15 min"}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg font-medium leading-relaxed text-zinc-300 md:text-xl">
            {bookLine}
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 md:text-base">
            {en ? "On the call we cover:" : "En la llamada cubrimos:"}{" "}
            {covers.map((c) => c.title.replace(/\.$/, "")).join(" · ")}.
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            <Link to="/systems" className="text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline">
              {en ? "See the full system" : "Vea el sistema completo"}
            </Link>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 w-full max-w-4xl border border-[#27272A] bg-[#09090b] leading-[0] [&_iframe]:block"
        >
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
        </motion.div>

        <p className="relative z-10 mt-8 text-center text-base text-zinc-400">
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
      </main>

      <Footer />
    </div>
  );
};

export default Book;
