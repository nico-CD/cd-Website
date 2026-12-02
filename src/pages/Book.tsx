import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useTranslation } from "@/components/LanguageProvider";
import { BoardProofMock } from "@/components/BoardProofMock";
import { motion } from "framer-motion";
import { InlineWidget } from "react-calendly";
import { DEMO_HUB_URL } from "@/data/trades";

const Book = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const [calendlyHeight, setCalendlyHeight] = useState(700);

  useEffect(() => {
    const syncHeight = () => {
      setCalendlyHeight(window.innerWidth < 640 ? 920 : window.innerWidth < 768 ? 780 : 655);
    };
    syncHeight();
    window.addEventListener("resize", syncHeight);
    return () => window.removeEventListener("resize", syncHeight);
  }, []);

  const covers = en
    ? [
        {
          n: "1",
          title: "Baseline Assessment",
          body: "Where jobs leak. What to fix first.",
        },
        {
          n: "2",
          title: "Custom demo system",
          body: "Click through live. Your shop's name on the board.",
        },
        {
          n: "3",
          title: "Path to live system.",
          body: "What ships. What you run. In order.",
        },
      ]
    : [
        {
          n: "1",
          title: "Evaluación de línea base",
          body: "Dónde se pierden trabajos. Qué arreglar primero.",
        },
        {
          n: "2",
          title: "Sistema demo a medida",
          body: "Recorra en vivo. El nombre de su taller en el tablero.",
        },
        {
          n: "3",
          title: "Camino al sistema en vivo.",
          body: "Qué se entrega. Qué corre usted. En orden.",
        },
      ];

  const bookLine = en
    ? "Fifteen minutes. One system for jobs paid. No pitch deck."
    : "Quince minutos. Una sistema para trabajos pagados. Sin pitch deck.";

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground selection:bg-[#10b981]/10">
      <SEOManager
        title={en ? "Book a call" : "Agende su llamada"}
        description={bookLine}
      />
      <Navbar />

      <main id="main" tabIndex={-1} className="relative flex min-h-screen flex-col items-center overflow-hidden bg-background px-4 pb-24 pt-28 sm:px-6">
        <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#10b981]/12 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto mb-10 w-full max-w-5xl px-2 text-center"
        >
          <h1 className="font-display text-5xl font-black uppercase leading-[1.05] tracking-normal text-foreground sm:text-6xl md:text-7xl">
            {en ? "Book your" : "Agende su"}{" "}
            <span className="text-[#10b981]">{en ? "15-min call" : "llamada de 15 min"}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg font-medium leading-relaxed text-zinc-400 md:text-xl">
            {bookLine}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 mb-14 w-full max-w-5xl"
        >
          <div className="flex flex-col gap-3 border-l-4 border-[#10b981] pl-5 md:pl-6">
            <h2 className="font-display text-3xl font-black uppercase leading-snug tracking-normal md:text-4xl">
              {en ? "What the call covers" : "Qué cubre la llamada"}
            </h2>
            <p className="text-base text-zinc-400 md:text-lg">
              {en ? "Three things. Then we build your system." : "Tres cosas. Luego construimos su sistema."}
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {covers.map((d) => (
              <article
                key={d.n}
                className="border border-[#10b981]/30 bg-gradient-to-b from-[#10b981]/[0.12] to-transparent px-5 py-7"
              >
                <span className="font-display text-4xl font-black text-[#10b981]/80">{d.n}</span>
                <h3 className="mt-4 text-lg font-black uppercase tracking-normal text-foreground">{d.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-300">{d.body}</p>
              </article>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 mb-14 grid w-full max-w-5xl gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center"
        >
          <div className="min-w-0">
            <BoardProofMock />
          </div>
          <div className="border border-white/10 bg-zinc-950/80 p-6 md:p-8">
            <p className="font-display text-2xl font-black uppercase tracking-normal text-foreground md:text-3xl">
              {en ? "Bring proof to the call." : "Lleve prueba a la llamada."}
            </p>
            <p className="mt-4 text-base leading-relaxed text-zinc-400 md:text-lg">
              {en
                ? "See what the leak costs on Tools. Walk a trade demo. Then lock the baseline for your system. Jobs paid."
                : "Vea cuánto cuesta la fuga en Herramientas. Recorra un demo. Luego fije la línea base de su sistema. Trabajos pagados."}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <Link
                to="/tools"
                className="inline-flex min-h-12 items-center text-base font-semibold text-[#10b981] underline-offset-4 hover:underline"
              >
                {en ? "See the money on Tools" : "Vea el dinero en Herramientas"}
              </Link>
              <a
                href={DEMO_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center text-base font-semibold text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline"
              >
                {en ? "Try a demo" : "Prueba un demo"}
              </a>
            </div>
          </div>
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
