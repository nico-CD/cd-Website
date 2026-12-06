import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BoardProofMock } from "@/components/BoardProofMock";
import { useTranslation } from "@/components/LanguageProvider";
import { BoardScene, IntakeScene, MoneyScene } from "@/components/sections/HomeScenes";

/**
 * Product proof: the shop app. Board stays here, not in the hero.
 * One story: proof → how a job runs (intake → board → money).
 */
const OfferSection = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const steps = en
    ? [
        {
          title: "Job intake",
          body: "Clients book without phone tag. English and Spanish intake that lands as a real job.",
          Scene: IntakeScene,
        },
        {
          title: "Owner board",
          body: "Every open job in one phone view. Status moves. Cash stays visible.",
          Scene: BoardScene,
        },
        {
          title: "Money trail",
          body: "Quoted, done, paid. You see what is still open before the week gets away.",
          Scene: MoneyScene,
        },
      ]
    : [
        {
          title: "Captación de trabajos",
          body: "Los clientes agendan sin el teléfono. Captación en inglés y español que llega como trabajo real.",
          Scene: IntakeScene,
        },
        {
          title: "Tablero del dueño",
          body: "Cada trabajo abierto en una vista. El estado se mueve. El dinero se ve.",
          Scene: BoardScene,
        },
        {
          title: "Rastro del dinero",
          body: "Cotizado, listo, cobrado. Ve lo que sigue abierto antes de que se escape la semana.",
          Scene: MoneyScene,
        },
      ];

  return (
    <section
      id="offer"
      className="relative scroll-mt-20 overflow-hidden px-6 pb-24 pt-28 md:pb-36 md:pt-36"
      aria-labelledby="offer-heading"
    >
      {/* Local bloom only. Page base color lives on <main>. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 48% 55% at 16% 42%, rgba(16,185,129,0.14) 0%, transparent 62%), radial-gradient(ellipse 40% 45% at 90% 18%, rgba(56,189,248,0.05) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14">
          <motion.div
            className="order-2 min-w-0 lg:order-1"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <BoardProofMock compact />
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              id="offer-heading"
              className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-foreground md:text-6xl lg:text-7xl"
            >
              <span className="block">{en ? "Your shop." : "Su taller."}</span>
              <span className="block text-[#10b981]">{en ? "One app." : "Una app."}</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-300 md:mt-6 md:text-lg">
              {en
                ? "Job intake, owner board, and money trail under your name. English and Spanish."
                : "Captación de trabajos, tablero del dueño y rastro del dinero con su nombre. Inglés y español."}
            </p>

            <div className="mt-8 md:mt-9">
              <Link
                to="/book"
                className="inline-flex min-h-14 items-center justify-center bg-[#10b981] px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "Book a call" : "Agende su llamada"}
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 md:mt-14">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#10b981]/90">
            {en ? "How a job runs" : "Cómo corre un trabajo"}
          </p>

          <ol className="mt-7 grid gap-9 md:grid-cols-3 md:gap-8">
            {steps.map(({ title, body, Scene }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center text-center md:items-start md:text-left"
              >
                <div className="relative">
                  <span className="absolute -left-1 -top-1 font-mono text-[10px] font-bold text-[#10b981]/70 md:-left-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Scene />
                </div>
                <h3 className="mt-4 font-display text-xl font-black uppercase tracking-normal text-white md:text-2xl">
                  {title}
                </h3>
                <p className="mt-2.5 max-w-xs text-base leading-relaxed text-zinc-300">{body}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
