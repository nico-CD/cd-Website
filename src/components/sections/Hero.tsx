import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";

interface HeroProps {
  onContactClick?: () => void;
}

const PAIN_EN = ["Losing jobs?", "Bleeding cash?", "Hours gone?", "Always stressed?"] as const;
const PAIN_ES = ["¿Trabajos perdidos?", "¿Sangrando dinero?", "¿Horas perdidas?", "¿Siempre estresado?"] as const;
const ROTATE_MS = 3500;

const ROW_EN = [
  { tag: "HVAC", status: "Queued", tone: "text-amber-300" },
  { tag: "Waste", status: "Out", tone: "text-sky-300" },
  { tag: "GC", status: "On site", tone: "text-emerald-300" },
] as const;

const ROW_ES = [
  { tag: "HVAC", status: "En cola", tone: "text-amber-300" },
  { tag: "Residuos", status: "En ruta", tone: "text-sky-300" },
  { tag: "GC", status: "En sitio", tone: "text-emerald-300" },
] as const;

const Hero = (_props: HeroProps) => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const pains = en ? PAIN_EN : PAIN_ES;
  const rows = en ? ROW_EN : ROW_ES;
  const [index, setIndex] = useState(0);
  const [activeRow, setActiveRow] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setIndex(0);
      return;
    }
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % pains.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion, pains.length]);

  useEffect(() => {
    if (reduceMotion) {
      setActiveRow(0);
      return;
    }
    const id = window.setInterval(() => {
      setActiveRow((prev) => (prev + 1) % rows.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [reduceMotion, rows.length]);

  const longestPain = pains.reduce((a, b) => (a.length >= b.length ? a : b), pains[0]);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#07090c] md:min-h-[92vh]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 85% 45%, rgba(16,185,129,0.22) 0%, transparent 58%), radial-gradient(ellipse 40% 45% at 8% 70%, rgba(39,52,68,0.55) 0%, transparent 50%), linear-gradient(155deg, #0a0d11 0%, #121820 42%, #0b1016 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 pb-14 pt-24 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-12 md:pb-16 md:pt-28 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <h1 className="w-full font-display uppercase leading-[0.95] hyphens-none [overflow-wrap:normal] [word-break:normal]">
            <span
              className={`relative block font-black tracking-normal text-white ${
                en
                  ? "text-[clamp(1.85rem,6.5vw,4.25rem)] sm:text-5xl lg:text-6xl xl:text-7xl"
                  : "text-[clamp(1.55rem,5.5vw,3.1rem)] sm:text-4xl lg:text-5xl"
              }`}
              aria-live="polite"
            >
              <span className="invisible block" aria-hidden>
                {longestPain}
              </span>
              {reduceMotion ? (
                <span className="absolute inset-x-0 top-0 block">{pains[0]}</span>
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={pains[index]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="absolute inset-x-0 top-0 block"
                  >
                    {pains[index]}
                  </motion.span>
                </AnimatePresence>
              )}
            </span>
            <span
              className={`mt-3 block font-black tracking-normal text-[#10b981] ${
                en
                  ? "text-[clamp(1.55rem,5.8vw,3.25rem)] sm:text-4xl lg:text-5xl xl:text-6xl"
                  : "text-[clamp(1.4rem,5vw,2.6rem)] sm:text-3xl lg:text-4xl xl:text-5xl"
              }`}
            >
              {en ? "We got your back." : "Aquí estamos."}
            </span>
          </h1>

          <p
            className={`mt-7 max-w-xl font-medium leading-snug text-zinc-200 md:mt-8 ${
              en ? "text-lg md:text-xl" : "text-base md:text-lg"
            }`}
          >
            {en
              ? "We build the shop apps for trades. Your clients book without the phone tag and you run the work from one job board."
              : "Armamos las apps de taller para oficios. Sus clientes agendan sin el teléfono y usted corre el trabajo desde un tablero."}
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col items-stretch gap-4 sm:max-w-none sm:flex-row sm:items-center">
            <Link
              to="/book"
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-lg font-bold uppercase text-zinc-950 shadow-[0_12px_40px_rgba(16,185,129,0.28)] transition-colors hover:bg-[#0ea672]"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
            <a
              href="#engines"
              className="inline-flex min-h-11 items-center justify-center text-sm font-bold uppercase tracking-[0.16em] text-zinc-400 transition-colors hover:text-[#10b981] sm:justify-start"
            >
              {en ? "Try a demo" : "Pruebe un demo"}
            </a>
          </div>
        </motion.div>

        {/* Right-side weight: phone board silhouette (not the Offer BoardProof) */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="relative mx-auto w-full max-w-sm md:mx-0 md:max-w-none md:justify-self-end"
          aria-hidden
        >
          <div className="pointer-events-none absolute -inset-8 rounded-full bg-[#10b981]/15 blur-3xl md:-inset-12" />
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0c1118]/90 shadow-[0_30px_80px_-30px_rgba(16,185,129,0.45)] backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                {en ? "Owner board" : "Tablero"}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#10b981]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                {en ? "Open" : "Abierto"}
              </span>
            </div>
            <ul className="space-y-2.5 p-4">
              {rows.map((row, i) => {
                const on = activeRow === i;
                return (
                  <li
                    key={row.tag}
                    className={`rounded-lg border px-3.5 py-3 transition-all duration-500 ${
                      on
                        ? "border-[#10b981]/50 bg-[#10b981]/10 shadow-[0_0_24px_-8px_rgba(16,185,129,0.55)]"
                        : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-bold text-zinc-100">{row.tag}</span>
                      <span className={`font-mono text-[10px] font-bold uppercase tracking-wider ${row.tone}`}>
                        {row.status}
                      </span>
                    </div>
                    <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full bg-[#10b981] transition-all duration-700 ${
                          on ? "w-[72%]" : i < activeRow ? "w-full" : "w-[28%]"
                        }`}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-white/10 px-4 py-3">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                {en ? "Jobs stay on one board" : "Trabajos en un tablero"}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
