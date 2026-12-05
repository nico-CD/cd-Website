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
    <section className="relative isolate flex min-h-[92vh] flex-col overflow-hidden bg-[#07090c]">
      {/* Brand field: steel wash + grain + emerald rim light — no stock photo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 78% 42%, rgba(16,185,129,0.16) 0%, transparent 55%), radial-gradient(ellipse 60% 50% at 12% 80%, rgba(39,52,68,0.55) 0%, transparent 50%), linear-gradient(155deg, #0a0d11 0%, #121820 42%, #0b1016 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 70% 60% at 70% 40%, black 0%, transparent 75%)",
        }}
        aria-hidden
      />

      <img
        src="/bull_PNGs/vect.bull.svg"
        alt=""
        className="pointer-events-none absolute -right-[8%] top-[18%] h-[min(72vh,640px)] w-auto opacity-[0.14] md:-right-[4%] md:top-[12%] md:opacity-[0.18]"
        decoding="async"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#07090c] to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[92vh] w-full max-w-6xl flex-col justify-end px-6 pb-16 pt-32 md:pb-24 md:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="mb-5 font-display text-sm font-bold uppercase tracking-[0.22em] text-[#10b981] md:text-base">
            Carrillo Dynamics
          </p>
          <h1 className="w-full font-display uppercase leading-[0.95] hyphens-none [overflow-wrap:normal] [word-break:normal]">
            <span
              className={`relative block overflow-hidden font-black tracking-normal text-white ${
                en
                  ? "h-[2.1em] text-[clamp(2.1rem,8.5vw,4.75rem)] sm:h-[1.05em] sm:text-5xl lg:text-7xl"
                  : "h-[2.1em] text-[clamp(1.75rem,6.8vw,3.5rem)] sm:h-[1.05em] sm:text-4xl lg:text-5xl"
              }`}
              aria-live="polite"
            >
              {reduceMotion ? (
                <span className="block">{pains[0]}</span>
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={pains[index]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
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
                  ? "text-[clamp(1.75rem,7.5vw,3.75rem)] sm:text-4xl lg:text-6xl"
                  : "text-[clamp(1.55rem,6vw,3rem)] sm:text-3xl lg:text-5xl"
              }`}
            >
              {en ? "We got your back." : "Aquí estamos."}
            </span>
          </h1>

          <p
            className={`mt-8 max-w-xl font-medium leading-snug text-zinc-200 md:mt-10 ${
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
