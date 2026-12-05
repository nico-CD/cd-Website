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

const Hero = (_props: HeroProps) => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const pains = en ? PAIN_EN : PAIN_ES;
  const [index, setIndex] = useState(0);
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

  const longestPain = pains.reduce((a, b) => (a.length >= b.length ? a : b), pains[0]);

  return (
    <section className="relative isolate flex min-h-[92vh] flex-col overflow-hidden bg-[#07090c]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 35%, rgba(16,185,129,0.14) 0%, transparent 55%), radial-gradient(ellipse 50% 40% at 50% 90%, rgba(39,52,68,0.45) 0%, transparent 50%), linear-gradient(180deg, #0a0d11 0%, #121820 48%, #0b1016 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.2] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#07090c] to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[92vh] w-full max-w-5xl flex-col items-center justify-center px-6 pb-16 pt-28 text-center md:pb-20 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-3xl"
        >
          <div className="mb-7 flex flex-col items-center gap-3 md:mb-8">
            <img
              src="/bull_PNGs/vect.bull.svg"
              alt=""
              className="h-12 w-12 opacity-90 md:h-14 md:w-14"
              decoding="async"
              aria-hidden
            />
            <p className="font-display text-xs font-bold uppercase tracking-[0.28em] text-zinc-400 md:text-sm">
              {en ? "Shop apps for trades." : "Apps de taller para oficios."}
            </p>
          </div>
          <h1 className="w-full font-display uppercase leading-[0.95] hyphens-none [overflow-wrap:normal] [word-break:normal]">
            <span
              className={`relative mx-auto block font-black tracking-normal text-white ${
                en
                  ? "text-[clamp(1.85rem,7vw,4.5rem)] sm:text-5xl lg:text-7xl"
                  : "text-[clamp(1.55rem,5.8vw,3.25rem)] sm:text-4xl lg:text-5xl"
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
                  ? "text-[clamp(1.55rem,6.2vw,3.5rem)] sm:text-4xl lg:text-6xl"
                  : "text-[clamp(1.4rem,5.2vw,2.75rem)] sm:text-3xl lg:text-5xl"
              }`}
            >
              {en ? "We got your back." : "Aquí estamos."}
            </span>
          </h1>

          <p
            className={`mx-auto mt-8 max-w-xl font-medium leading-snug text-zinc-200 md:mt-10 ${
              en ? "text-lg md:text-xl" : "text-base md:text-lg"
            }`}
          >
            {en
              ? "We build the shop apps for trades. Your clients book without the phone tag and you run the work from one job board."
              : "Armamos las apps de taller para oficios. Sus clientes agendan sin el teléfono y usted corre el trabajo desde un tablero."}
          </p>

          <div className="mt-8 flex w-full justify-center">
            <Link
              to="/book"
              className="inline-flex min-h-14 w-full max-w-md items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-lg font-bold uppercase text-zinc-950 shadow-[0_12px_40px_rgba(16,185,129,0.28)] transition-colors hover:bg-[#0ea672] sm:w-auto"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
