import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Hammer, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";

const PULSE_MS = 2200;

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
          Icon: Play,
        },
        {
          n: "02",
          title: "Book a call",
          description: "We'll map what your shop needs. No pitch deck, just the real gaps and how we fix them.",
          Icon: Calendar,
        },
        {
          n: "03",
          title: "We build your app",
          description: "We take care of the shop app. You take care of your clients.",
          Icon: Hammer,
        },
      ]
    : [
        {
          n: "01",
          title: "Pruebe un demo",
          description:
            "Pruebe una app de taller para su oficio. Captura trabajos, organiza la obra y sigue el dinero en un tablero.",
          Icon: Play,
        },
        {
          n: "02",
          title: "Agende su llamada",
          description:
            "Mapeamos lo que su taller necesita. Sin presentación de ventas, solo los huecos reales y cómo los cerramos.",
          Icon: Calendar,
        },
        {
          n: "03",
          title: "Construimos su app",
          description: "Nosotros cuidamos la app de taller. Usted cuida a sus clientes.",
          Icon: Hammer,
        },
      ];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-28 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#10b981]/12 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center md:mb-20">
          <h2 className="font-display text-4xl font-black uppercase leading-[1.08] tracking-normal text-foreground md:text-6xl lg:text-7xl">
            {en ? "How we work" : "Cómo trabajamos"}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-zinc-400 md:text-lg">
            {en
              ? "Three steps to get your shop app live. No bull."
              : "Tres pasos para tener su app de taller en vivo. Sin rodeos."}
          </p>
        </div>

        <div className="relative">
          <div
            className="pointer-events-none absolute left-[8%] right-[8%] top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-[#10b981]/50 to-transparent md:block"
            aria-hidden
          />

          <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
            {steps.map((step, index) => {
              const isActive = reduceMotion ? index === 0 : active === index;
              return (
                <motion.li
                  key={step.n}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12, duration: 0.45 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div
                    className={`relative z-10 mb-8 flex h-16 w-16 items-center justify-center rounded-full border bg-[#10251c] transition-all duration-500 ${
                      isActive
                        ? "scale-110 border-[#10b981] shadow-[0_0_48px_-8px_rgba(16,185,129,0.95)]"
                        : "scale-100 border-[#10b981]/35 shadow-[0_0_40px_-12px_rgba(16,185,129,0.35)]"
                    }`}
                  >
                    {isActive && !reduceMotion ? (
                      <span
                        className="absolute inset-0 animate-ping rounded-full bg-[#10b981]/25"
                        aria-hidden
                      />
                    ) : null}
                    <step.Icon
                      className={`relative h-7 w-7 transition-colors duration-500 ${
                        isActive ? "text-[#10b981]" : "text-[#10b981]/70"
                      }`}
                      aria-hidden
                    />
                  </div>
                  <p
                    className={`font-mono text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${
                      isActive ? "text-[#10b981]" : "text-[#10b981]/55"
                    }`}
                  >
                    {en ? `Step ${step.n}` : `Paso ${step.n}`}
                  </p>
                  <h3
                    className={`mt-3 font-display text-2xl font-black uppercase leading-snug tracking-normal transition-colors duration-500 md:text-3xl ${
                      isActive ? "text-zinc-50" : "text-zinc-300"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-4 max-w-xs text-base font-medium leading-relaxed transition-colors duration-500 md:text-lg ${
                      isActive ? "text-zinc-300" : "text-zinc-500"
                    }`}
                  >
                    {step.description}
                  </p>
                  {index < steps.length - 1 ? (
                    <ArrowRight className="mt-6 h-5 w-5 text-[#10b981]/60 md:hidden" aria-hidden />
                  ) : null}
                </motion.li>
              );
            })}
          </ol>
        </div>

        <div className="mt-20 text-center md:mt-28">
          <p className="mb-6 font-display text-2xl font-black leading-snug tracking-normal text-foreground md:text-4xl">
            {en ? "Try a demo shop app" : "Pruebe una app de taller"}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
