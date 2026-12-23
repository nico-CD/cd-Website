import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";
import { TRY_PATH } from "@/data/trades";
import { HeroFlow } from "@/components/sections/HeroFlow";

const Hero = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 80% 20%, rgba(16,185,129,0.16) 0%, transparent 55%), radial-gradient(ellipse 40% 50% at 8% 80%, rgba(39,52,68,0.45) 0%, transparent 55%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-6 pb-16 pt-28 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12 lg:pb-24 lg:pt-32">
        <div>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className={`font-display font-extrabold uppercase leading-[0.98] text-white ${
              en
                ? "text-[2.7rem] tracking-[0.01em] sm:text-6xl lg:text-[4.7rem] xl:text-[5.15rem]"
                : "text-[1.95rem] tracking-[0.01em] sm:text-[2.55rem] lg:text-[3.15rem] xl:text-[3.45rem]"
            }`}
          >
            <span className="block whitespace-nowrap">{en ? "Shop apps" : "Apps de taller"}</span>
            <span className="mt-2 block whitespace-nowrap text-[#10b981] sm:mt-3">{en ? "for trades." : "para oficios."}</span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-8 max-w-xl text-base font-medium leading-relaxed text-zinc-200 md:mt-10 md:text-xl"
          >
            {en
              ? "We build the shop app your clients request work on, with the job board you track it on, from intake to paid."
              : "Armamos la app de taller donde sus clientes piden el trabajo, con el tablero de trabajos donde usted lo sigue, desde la captación hasta el cobro."}
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center md:mt-12 md:gap-4"
          >
            <Link
              to={TRY_PATH}
              className="inline-flex min-h-12 items-center justify-center border border-[#0b6b4d] bg-[#10b981] px-7 py-3 text-sm font-bold text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_2px_0_#0b6b4d,0_8px_14px_-8px_rgba(11,107,77,0.55)] transition-[background-color,transform,box-shadow] hover:bg-[#12c98d] active:translate-y-[2px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_0_#0b6b4d]"
            >
              {en ? "Try a live demo" : "Pruebe un demo en vivo"}
            </Link>
            <Link
              to="/book"
              className="text-sm font-semibold text-zinc-200 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-[#10b981]"
            >
              {en ? "Or book a call" : "O agende una llamada"}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <HeroFlow />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
