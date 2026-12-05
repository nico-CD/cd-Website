import { motion } from "framer-motion";
import { ArrowRight, Calendar, Hammer, Play } from "lucide-react";
import { useTranslation } from "@/components/LanguageProvider";

const HowItWorks = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const steps = en
    ? [
        {
          n: "01",
          title: "Try a demo",
          description: "Open a live shop app for your trade. See the site and the phone board.",
          Icon: Play,
        },
        {
          n: "02",
          title: "Book a call",
          description: "We map what your shop needs. No pitch deck, just the real gaps.",
          Icon: Calendar,
        },
        {
          n: "03",
          title: "We build your app",
          description: "Site plus phone board under your name. You run the shop.",
          Icon: Hammer,
        },
      ]
    : [
        {
          n: "01",
          title: "Pruebe un demo",
          description: "Abra una app de taller en vivo. Vea el sitio y el tablero en el teléfono.",
          Icon: Play,
        },
        {
          n: "02",
          title: "Agende su llamada",
          description: "Vemos qué le falta a su taller. Sin presentación de ventas, solo los huecos reales.",
          Icon: Calendar,
        },
        {
          n: "03",
          title: "Construimos su app",
          description: "Sitio y tablero en el teléfono con su nombre. Usted lleva el taller.",
          Icon: Hammer,
        },
      ];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]">
        <img
          src="/bull_PNGs/vect.bull.svg"
          alt=""
          className="h-[640px] w-[640px] object-contain"
          decoding="async"
        />
      </div>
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
            {steps.map((step, index) => (
              <motion.li
                key={step.n}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.45 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-[#10b981]/45 bg-[#10251c] shadow-[0_0_40px_-12px_rgba(16,185,129,0.7)]">
                  <step.Icon className="h-7 w-7 text-[#10b981]" aria-hidden />
                </div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#10b981]/80">
                  {en ? `Step ${step.n}` : `Paso ${step.n}`}
                </p>
                <h3 className="mt-3 font-display text-2xl font-black uppercase leading-snug tracking-normal text-zinc-100 md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-xs text-base font-medium leading-relaxed text-zinc-400 md:text-lg">
                  {step.description}
                </p>
                {index < steps.length - 1 ? (
                  <ArrowRight
                    className="mt-6 h-5 w-5 text-[#10b981]/60 md:hidden"
                    aria-hidden
                  />
                ) : null}
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-20 text-center md:mt-28">
          <p className="mb-6 font-display text-2xl font-black leading-snug tracking-normal text-foreground md:text-4xl">
            {en ? "Try a live demo" : "Pruebe un demo en vivo"}
          </p>
          <div className="flex justify-center">
            <a
              href="#engines"
              className="inline-flex min-h-14 items-center gap-2 rounded-md bg-[#10b981] px-8 py-4 text-sm font-black uppercase tracking-wider text-zinc-950 transition-colors hover:bg-[#0ea672] md:text-base"
            >
              {en ? "Pick your trade" : "Elija su oficio"}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
