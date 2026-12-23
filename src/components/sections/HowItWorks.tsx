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
          description: "We set up the shop app for your trade. You keep running the jobs.",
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
          description: "Armamos la app de taller para su oficio. Usted sigue corriendo los trabajos.",
          Scene: BuildScene,
        },
      ];

  return (
    <section className="relative overflow-hidden bg-[#c9d4db] px-6 pb-20 pt-16 text-[#122027] md:pb-28 md:pt-24">

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          className="mb-12 text-center md:mb-16"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-[0.02em] text-[#122027] md:text-5xl">
            {en ? "How we work" : "Cómo trabajamos"}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#1c2c34] md:text-lg">
            {en
              ? "Try a shop, talk through the gaps, then we build yours. No bull."
              : "Pruebe un taller, hablamos de los huecos y armamos el suyo. Sin rodeos."}
          </p>
        </motion.div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-6 lg:gap-8">
          {steps.map((step, index) => {
            const isActive = reduceMotion ? index === 0 : active === index;
            return (
              <motion.li
                key={step.n}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="relative flex flex-col items-center border border-[#7d909b] bg-[#e7eef1] px-5 py-8 text-center"
              >
                <div className="flex h-[188px] w-full items-center justify-center md:h-[168px] lg:h-[204px]">
                  <div className="origin-center scale-[1.55] md:scale-[1.12] lg:scale-[1.6] xl:scale-[1.7]">
                    <motion.div
                      animate={{
                        scale: isActive ? 1.03 : 1,
                      }}
                      transition={{ duration: 0.45 }}
                      className="relative"
                    >
                      <step.Scene active={isActive} />
                    </motion.div>
                  </div>
                </div>
                <h3 className="mt-4 text-xl font-semibold leading-snug text-[#122027] md:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-base font-medium leading-relaxed text-[#1c2c34] md:text-lg">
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
          className="mt-16 flex justify-center md:mt-20"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
        >
          <Link
            to="/book"
            className="inline-flex min-h-12 items-center justify-center border border-[#0b6b4d] bg-[#10b981] px-7 py-3 text-sm font-bold text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_2px_0_#0b6b4d,0_8px_14px_-8px_rgba(11,107,77,0.55)] transition-[background-color,transform,box-shadow] hover:bg-[#12c98d] active:translate-y-[2px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_0_#0b6b4d]"
          >
            {en ? "Book a call" : "Agende su llamada"}
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
