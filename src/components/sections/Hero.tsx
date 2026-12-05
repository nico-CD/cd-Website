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

  return (
    <section className="relative isolate flex min-h-[92vh] flex-col overflow-hidden bg-background">
      <img
        src="/main-hero.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
        decoding="async"
        fetchPriority="high"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(105deg,rgba(5,8,12,0.92)_0%,rgba(5,8,12,0.72)_42%,rgba(5,8,12,0.35)_72%,rgba(5,8,12,0.2)_100%),linear-gradient(180deg,rgba(5,8,12,0.45)_0%,transparent_38%,rgba(5,8,12,0.88)_100%)]"
        aria-hidden
      />
      <img
        src="/bull_PNGs/vect.bull.svg"
        alt=""
        className="pointer-events-none absolute -right-8 bottom-8 h-40 w-40 opacity-[0.12] md:right-10 md:bottom-12 md:h-56 md:w-56"
        decoding="async"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col justify-end px-6 pb-16 pt-32 md:pb-24 md:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <h1 className="w-full font-display uppercase leading-[0.95] hyphens-none [overflow-wrap:normal] [word-break:normal]">
            <span
              className={`relative block font-black tracking-normal text-white ${
                en
                  ? "min-h-[1.05em] text-[clamp(2.1rem,8.5vw,4.75rem)] sm:text-5xl lg:text-7xl"
                  : "min-h-[1.05em] text-[clamp(1.75rem,6.8vw,3.5rem)] sm:text-4xl lg:text-5xl"
              }`}
              aria-live="polite"
            >
              {reduceMotion ? (
                pains[0]
              ) : (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={pains[index]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    className="absolute inset-x-0 top-0"
                  >
                    {pains[index]}
                  </motion.span>
                </AnimatePresence>
              )}
            </span>
            <span
              className={`mt-2 block font-black tracking-normal text-[#10b981] ${
                en
                  ? "text-[clamp(1.75rem,7.5vw,3.75rem)] sm:text-4xl lg:text-6xl"
                  : "text-[clamp(1.55rem,6vw,3rem)] sm:text-3xl lg:text-5xl"
              }`}
            >
              {en ? "We got your back." : "Aquí estamos."}
            </span>
          </h1>

          <p
            className={`mt-5 max-w-xl font-medium leading-snug text-zinc-200 md:mt-6 ${
              en ? "text-lg md:text-xl" : "text-base md:text-lg"
            }`}
          >
            {en
              ? "We build the shop apps for trades. Clients book without the phone tag. You run the work from one job board."
              : "Armamos las apps de taller para oficios. Los clientes agendan sin el teléfono. Usted corre el trabajo desde un tablero."}
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col items-stretch">
            <Link
              to="/book"
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-lg font-bold uppercase text-zinc-950 shadow-[0_12px_40px_rgba(16,185,129,0.28)] transition-colors hover:bg-[#0ea672]"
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
