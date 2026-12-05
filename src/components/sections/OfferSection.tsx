import { Link } from "react-router-dom";
import { CircleDollarSign, FileInput, LayoutDashboard, Truck } from "lucide-react";
import { BoardProofMock } from "@/components/BoardProofMock";
import { useTranslation } from "@/components/LanguageProvider";

/**
 * Product proof: the shop app. Board stays here, not in the hero.
 * Absorbs the old /systems pillars + money path.
 */
const OfferSection = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const pillars = en
    ? [
        {
          title: "Front door",
          body: "Clients book without phone tag. English and Spanish intake that lands as a real job.",
          Icon: FileInput,
        },
        {
          title: "Owner board",
          body: "Every open job in one phone view. Status moves. Cash stays visible.",
          Icon: LayoutDashboard,
        },
        {
          title: "Money trail",
          body: "Quoted, done, paid. You see what is still open before the week gets away.",
          Icon: CircleDollarSign,
        },
      ]
    : [
        {
          title: "Puerta de entrada",
          body: "Los clientes agendan sin el teléfono. Captación en inglés y español que llega como trabajo real.",
          Icon: FileInput,
        },
        {
          title: "Tablero del dueño",
          body: "Cada trabajo abierto en una vista. El estado se mueve. El dinero se ve.",
          Icon: LayoutDashboard,
        },
        {
          title: "Rastro del dinero",
          body: "Cotizado, listo, cobrado. Ve lo que sigue abierto antes de que se escape la semana.",
          Icon: CircleDollarSign,
        },
      ];

  const path = en
    ? [
        { title: "Lead hits", Icon: FileInput },
        { title: "On your board", Icon: LayoutDashboard },
        { title: "Crew moves", Icon: Truck },
        { title: "Cash closes", Icon: CircleDollarSign },
      ]
    : [
        { title: "Llega el pedido", Icon: FileInput },
        { title: "En su tablero", Icon: LayoutDashboard },
        { title: "La cuadrilla", Icon: Truck },
        { title: "Se cobra", Icon: CircleDollarSign },
      ];

  return (
    <section
      id="offer"
      className="relative scroll-mt-20 overflow-hidden border-b border-border bg-zinc-950 px-6 py-20 md:py-28"
      aria-labelledby="offer-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_30%,rgba(16,185,129,0.12),transparent_55%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
          <div>
            <h2
              id="offer-heading"
              className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-foreground md:text-6xl lg:text-7xl"
            >
              <span className="block">{en ? "Your shop." : "Su taller."}</span>
              <span className="block text-[#10b981]">{en ? "One app." : "Una app."}</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-300 md:text-lg">
              {en
                ? "Intake, board, and cash trail under your name. English and Spanish."
                : "Captación, tablero y rastro de dinero con su nombre. Inglés y español."}
            </p>

            <div className="mt-10">
              <Link
                to="/book"
                className="inline-flex min-h-14 items-center justify-center bg-[#10b981] px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "Book a call" : "Agende su llamada"}
              </Link>
            </div>
          </div>

          <div className="min-w-0">
            <BoardProofMock compact />
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {pillars.map(({ title, body, Icon }) => (
            <article key={title} className="rounded-lg border border-white/15 bg-background/80 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#10b981]/15 text-[#10b981]">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-5 font-display text-xl font-black uppercase tracking-normal text-white">
                {title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">{body}</p>
            </article>
          ))}
        </div>

        <ol className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
          {path.map(({ title, Icon }, i) => (
            <li
              key={title}
              className="flex items-center gap-3 rounded-md border border-white/10 bg-white/[0.03] px-4 py-3"
            >
              <span className="font-mono text-xs font-bold text-[#10b981]/70">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Icon className="h-4 w-4 shrink-0 text-[#10b981]" aria-hidden />
              <span className="text-sm font-semibold text-zinc-200">{title}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default OfferSection;
