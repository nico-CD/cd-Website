import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "@/components/LanguageProvider";
import { DEMO_HUB_URL } from "@/data/trades";

const HowItWorks = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const steps = en
    ? [
        {
          n: "1",
          title: "Try a demo",
          description: "Open a live demo for your shop. See the system move jobs to paid.",
        },
        {
          n: "2",
          title: "Book a call",
          description: "We map what your shop needs. No pitch deck, just the real gaps.",
        },
        {
          n: "3",
          title: "We build your system",
          description: "Money made. Time saved. Jobs paid. You run the shop.",
        },
      ]
    : [
        {
          n: "1",
          title: "Pruebe un demo",
          description: "Abra un demo en vivo para su taller. Vea el sistema llevar trabajos a pagado.",
        },
        {
          n: "2",
          title: "Agende su llamada",
          description: "Mapeamos lo que su taller necesita. Sin pitch, solo las fallas reales.",
        },
        {
          n: "3",
          title: "Construimos su sistema",
          description: "Dinero ganado. Tiempo ahorrado. Trabajos pagados. Usted corre el taller.",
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
              ? "Three steps to get your system built. No bull."
              : "Tres pasos para construir su sistema. Sin bull."}
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-5 lg:gap-8">
          {steps.map((step, index) => (
            <div key={step.n} className="contents">
              <motion.article
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.45 }}
                className="relative flex flex-col border border-[#27272A] bg-gradient-to-b from-[#10b981]/[0.07] to-transparent px-7 py-10 text-center md:px-8 md:py-12"
              >
                <span className="mb-6 font-display text-4xl font-black tracking-normal text-[#10b981]/90 md:text-5xl">
                  {step.n}
                </span>
                <h3 className="font-display text-xl font-black uppercase leading-snug tracking-normal text-zinc-100 md:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-5 text-base font-medium leading-relaxed text-zinc-400 md:text-lg">
                  {step.description}
                </p>
              </motion.article>

              {index < steps.length - 1 && (
                <div
                  className="hidden items-center justify-center self-center text-[#10b981]/80 md:flex"
                  aria-hidden
                >
                  <span className="h-px w-6 bg-[#10b981]/35 lg:w-10" />
                  <ArrowRight className="h-5 w-5 shrink-0" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-20 text-center md:mt-28">
          <p className="mb-6 font-display text-2xl font-black leading-snug tracking-normal text-foreground md:text-4xl">
            {en ? "Ready to lock your system?" : "¿Listo para fijar su sistema?"}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <Link
              to="/book"
              className="inline-flex min-h-14 items-center gap-2 rounded-md bg-[#10b981] px-8 py-4 text-sm font-black uppercase tracking-wider text-zinc-950 transition-colors hover:bg-[#0ea672] md:text-base"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
            <a
              href={DEMO_HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center text-base font-semibold text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline"
            >
              {en ? "Try a demo first" : "Pruebe un demo primero"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
