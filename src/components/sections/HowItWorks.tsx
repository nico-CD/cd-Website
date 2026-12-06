import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";
import { BookScene, BuildScene, DemoScene } from "@/components/sections/HomeScenes";

const PULSE_MS = 2400;

const HowItWorks = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const [active, setActive] = useState(0);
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
      setActive(0);
      return;
    }
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % 3);
    }, PULSE_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const steps = en
    ? [
        {
          n: "01",
          title: "Try a demo",
          description:
            "Demo a shop app for your trade. It catches jobs, organizes work, and tracks cash on one board.",
          Scene: DemoScene,
        },
        {
          n: "02",
          title: "Book a call",
          description: "We map what your shop needs. No pitch deck, just the real gaps and how we fix them.",
          Scene: BookScene,
        },
        {
          n: "03",
          title: "We build your app",
          description: "We take care of the shop app. You take care of your clients.",
          Scene: BuildScene,
        },
      ]
    : [
        {
          n: "01",
          title: "Pruebe un demo",
          description:
            "Pruebe una app de taller para su oficio. Captura trabajos, organiza la obra y sigue el dinero en un tablero.",
          Scene: DemoScene,
        },
        {
          n: "02",
          title: "Agende su llamada",
          description:
            "Mapeamos lo que su taller necesita. Sin presentación de ventas, solo los huecos reales y cómo los cerramos.",
          Scene: BookScene,
        },
        {
          n: "03",
          title: "Construimos su app",
          description: "Nosotros cuidamos la app de taller. Usted cuida a sus clientes.",
          Scene: BuildScene,
        },
      ];

  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-24 md:pb-32 md:pt-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 52% 48% at 50% 28%, rgba(16,185,129,0.1) 0%, transparent 62%), radial-gradient(ellipse 36% 40% at 8% 78%, rgba(39,52,68,0.35) 0%, transparent 65%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          className="mb-12 text-center md:mb-16"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-display text-4xl font-black uppercase leading-[1.08] tracking-normal text-foreground md:text-6xl lg:text-7xl">
            {en ? "How we work" : "Cómo trabajamos"}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed text-zinc-400 md:mt-5 md:text-lg">
            {en
              ? "Three steps to get your shop app live. No bull."
              : "Tres pasos para tener su app de taller en vivo. Sin rodeos."}
          </p>
        </motion.div>

        <ol className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-10">
          {steps.map((step, index) => {
            const isActive = reduceMotion ? index === 0 : active === index;
            return (
              <motion.li
                key={step.n}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="relative flex flex-col items-center text-center"
              >
                <motion.div
                  animate={{
                    scale: isActive ? 1.04 : 0.96,
                    opacity: isActive ? 1 : 0.72,
                  }}
                  transition={{ duration: 0.45 }}
                  className="relative"
                >
                  <step.Scene active={isActive} />
                </motion.div>
                <p
                  className={`mt-5 font-mono text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${
                    isActive ? "text-[#10b981]" : "text-[#10b981]/55"
                  }`}
                >
                  {en ? `Step ${step.n}` : `Paso ${step.n}`}
                </p>
                <h3
                  className={`mt-2.5 font-display text-2xl font-black uppercase leading-snug tracking-normal transition-colors duration-500 md:text-3xl ${
                    isActive ? "text-zinc-50" : "text-zinc-400"
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-3 max-w-xs text-base font-medium leading-relaxed transition-colors duration-500 md:text-lg ${
                    isActive ? "text-zinc-300" : "text-zinc-500"
                  }`}
                >
                  {step.description}
                </p>
                {index < steps.length - 1 ? (
                  <ArrowRight className="mt-5 h-5 w-5 text-[#10b981]/60 md:hidden" aria-hidden />
                ) : null}
              </motion.li>
            );
          })}
        </ol>

        <motion.div
          className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 md:mt-20"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
        >
          <a
            href="#engines"
            className="inline-flex min-h-14 w-full max-w-xs items-center justify-center gap-2 rounded-md bg-[#10b981] px-8 py-4 text-sm font-black uppercase tracking-wider text-zinc-950 transition-colors hover:bg-[#0ea672] sm:w-auto md:text-base"
          >
            {en ? "Pick your trade" : "Elija su oficio"}
            <ArrowRight className="h-5 w-5" aria-hidden />
          </a>
          <Link
            to="/book"
            className="inline-flex min-h-14 w-full max-w-xs items-center justify-center rounded-md border border-white/25 px-8 py-4 text-sm font-black uppercase tracking-wider text-zinc-100 transition-colors hover:border-[#10b981]/60 hover:text-white sm:w-auto md:text-base"
          >
            {en ? "Book a call" : "Agende su llamada"}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
