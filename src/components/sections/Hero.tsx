import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";
import { BullArc } from "@/components/sections/BullArc";
import { DEMO_HUB_URL } from "@/data/trades";

interface HeroProps {
  onContactClick?: () => void;
}

const Hero = (_props: HeroProps) => {
  const { lang } = useTranslation();
  const en = lang === "en";

  return (
    <section className="relative flex min-h-[88vh] flex-col justify-center overflow-hidden bg-background px-6 pb-16 pt-32 transition-colors duration-300 md:pb-24 md:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_25%,rgba(16,185,129,0.12),transparent_50%),radial-gradient(ellipse_at_90%_60%,rgba(16,185,129,0.07),transparent_45%),linear-gradient(to_bottom,transparent_45%,hsl(240_5.9%_3.5%)_100%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <h1 className="w-full max-w-full break-words font-display uppercase leading-[0.95] [overflow-wrap:anywhere]">
            <span className="block text-[clamp(2.25rem,9.2vw,5.5rem)] font-black tracking-normal text-white sm:text-6xl lg:text-8xl">
              {en ? "Losing jobs?" : "¿Perdiendo trabajos?"}
            </span>
            <span className="mt-2 block text-[clamp(1.9rem,8vw,4.5rem)] font-black tracking-normal text-[#10b981] sm:text-5xl lg:text-7xl">
              {en ? "We got your back." : "Cuenta con nosotros."}
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-xl font-medium leading-snug text-zinc-200 md:mt-7 md:text-2xl">
            {en
              ? "We engineer systems for local shops. Jobs secured. Money made. Time saved."
              : "Ingeniamos sistemas para talleres locales. Trabajos asegurados. Dinero ganado. Tiempo ahorrado."}
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:max-w-none">
            <Link
              to="/book"
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-lg font-bold uppercase text-zinc-950 transition-colors hover:bg-[#0ea672]"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
            <a
              href={DEMO_HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] px-6 py-4 text-base font-semibold text-zinc-200 transition-colors hover:border-[#10b981]/50 hover:text-white"
            >
              {en ? "Try a demo" : "Prueba un demo"}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
        >
          <BullArc />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
