import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";
import { BoardProofMock } from "@/components/BoardProofMock";

interface HeroProps {
  onContactClick?: () => void;
}

const Hero = (_props: HeroProps) => {
  const { lang } = useTranslation();
  const en = lang === "en";

  return (
    <section className="relative flex min-h-[88vh] flex-col justify-center overflow-hidden bg-background px-6 pb-16 pt-32 transition-colors duration-300 md:pb-24 md:pt-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_25%,rgba(16,185,129,0.14),transparent_50%),radial-gradient(ellipse_at_90%_55%,rgba(16,185,129,0.08),transparent_45%),linear-gradient(to_bottom,transparent_40%,hsl(240_5.9%_3.5%)_100%)]" />
      <div className="pointer-events-none absolute -right-16 top-24 opacity-[0.07] md:right-8 md:top-28" aria-hidden>
        <img src="/bull_PNGs/vect.bull.svg" alt="" className="h-64 w-64 object-contain md:h-80 md:w-80" decoding="async" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          <p className="font-display text-xl font-black uppercase tracking-[0.12em] text-white sm:text-2xl md:text-3xl">
            Carrillo Dynamics
          </p>

          <h1 className="mt-5 w-full max-w-full font-display uppercase leading-[0.95] hyphens-none [overflow-wrap:normal] [word-break:normal]">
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
            className={`mt-5 max-w-lg font-medium leading-snug text-zinc-300 md:mt-6 ${
              en ? "text-lg md:text-xl" : "text-base md:text-lg"
            }`}
          >
            {en
              ? "Front door + owner board. Jobs move to paid. Money made. Time saved."
              : "Frente + tablero del dueño. Trabajos a pagado. Dinero ganado. Tiempo ahorrado."}
          </p>

          <div className="mt-6 flex w-full max-w-md flex-col items-stretch sm:mt-8 lg:max-w-none">
            <Link
              to="/book"
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-lg font-bold uppercase text-zinc-950 transition-colors hover:bg-[#0ea672]"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="min-w-0"
        >
          <BoardProofMock />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
