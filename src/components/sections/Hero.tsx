import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";

interface HeroProps {
  onContactClick?: () => void;
}

const Hero = (_props: HeroProps) => {
  const { lang } = useTranslation();
  const en = lang === "en";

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
          <p className="font-display text-xl font-black uppercase tracking-[0.12em] text-white sm:text-2xl md:text-3xl">
            Carrillo Dynamics
          </p>

          <h1 className="mt-5 w-full font-display uppercase leading-[0.95] hyphens-none [overflow-wrap:normal] [word-break:normal]">
            <span
              className={`block font-black tracking-normal text-white ${
                en
                  ? "text-[clamp(2.1rem,8.5vw,4.75rem)] sm:text-5xl lg:text-7xl"
                  : "text-[clamp(1.75rem,6.8vw,3.5rem)] sm:text-4xl lg:text-5xl"
              }`}
            >
              {en ? "Losing jobs?" : "¿Trabajos perdidos?"}
            </span>
            <span
              className={`mt-2 block font-black tracking-normal text-[#10b981] ${
                en
                  ? "text-[clamp(1.75rem,7.5vw,3.75rem)] sm:text-4xl lg:text-6xl"
                  : "text-[clamp(1.55rem,6vw,3rem)] sm:text-3xl lg:text-5xl"
              }`}
            >
              {en ? "We build the shop app." : "Armamos la app del taller."}
            </span>
          </h1>

          <p
            className={`mt-5 max-w-xl font-medium leading-snug text-zinc-200 md:mt-6 ${
              en ? "text-lg md:text-xl" : "text-base md:text-lg"
            }`}
          >
            {en
              ? "We build the site customers use to request work, and the phone board you use to run the shop."
              : "Armamos el sitio donde el cliente pide el trabajo, y el tablero en el teléfono con el que usted corre el taller."}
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
