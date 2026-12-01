import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";
import { DEMO_HUB_URL } from "@/data/trades";

const OfferSection = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const points = en
    ? [
        {
          title: "Capture the job",
          body: "Web and phone intake that lands on a board — not a sticky note or a lost text.",
        },
        {
          title: "Run the day",
          body: "Owner board with status you can trust: queued, out, on site, done.",
        },
        {
          title: "See it paid",
          body: "Money made. Time saved. Jobs paid. The point of the system is cash, not screenshots.",
        },
      ]
    : [
        {
          title: "Capture el trabajo",
          body: "Captación web y telefónica que cae en un tablero — no en un post-it o un texto perdido.",
        },
        {
          title: "Corra el día",
          body: "Tablero de dueño con estado en el que puede confiar: en cola, en ruta, en sitio, listo.",
        },
        {
          title: "Véalo pagado",
          body: "Dinero ganado. Tiempo ahorrado. Trabajos pagados. El sistema es por el efectivo, no por capturas.",
        },
      ];

  return (
    <section className="border-b border-border bg-background px-6 py-20 md:py-28" aria-labelledby="offer-heading">
      <div className="mx-auto max-w-6xl">
        <h2
          id="offer-heading"
          className="font-display text-3xl font-black uppercase tracking-tight text-foreground md:text-5xl"
        >
          {en ? "What we actually build" : "Qué construimos de verdad"}
        </h2>
        <p className="mt-4 max-w-2xl text-base text-zinc-400 md:text-lg">
          {en
            ? "Systems for local operators. Intake to board to paid. English and Spanish. Built around how your shop runs."
            : "Sistemas para operadores locales. De la captación al tablero al cobro. Inglés y español. Hecho a cómo corre su taller."}
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {points.map((p) => (
            <article key={p.title}>
              <h3 className="text-lg font-black uppercase tracking-wide text-[#10b981]">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">{p.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link
            to="/systems"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-zinc-200 transition-colors hover:border-[#10b981]/50 hover:text-white"
          >
            {en ? "Read the full offer" : "Lea la oferta completa"}
          </Link>
          <Link
            to="/tools"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-zinc-200 transition-colors hover:border-[#10b981]/50 hover:text-white"
          >
            {en ? "Owner tools" : "Herramientas"}
          </Link>
          <a
            href={DEMO_HUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-zinc-200 transition-colors hover:border-[#10b981]/50 hover:text-white"
          >
            {en ? "Try a demo" : "Prueba un demo"}
          </a>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
