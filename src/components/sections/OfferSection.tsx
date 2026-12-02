import { Link } from "react-router-dom";
import { BoardProofMock } from "@/components/BoardProofMock";
import { useTranslation } from "@/components/LanguageProvider";

const OfferSection = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const points = en
    ? [
        { title: "Capture", body: "Intake lands on a board, not a lost text." },
        { title: "Run", body: "Queued, out, on site, done." },
        { title: "Paid", body: "Cash on the board. Not screenshots." },
      ]
    : [
        { title: "Captación", body: "Cae en un tablero, no en un texto perdido." },
        { title: "Operación", body: "En cola, en ruta, en sitio, listo." },
        { title: "Pagado", body: "Efectivo en el tablero. No capturas." },
      ];

  return (
    <section
      className="relative overflow-hidden border-b border-border bg-background px-6 py-20 md:py-28"
      aria-labelledby="offer-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 24 0 L 0 0 0 24' fill='none' stroke='%2310b981' stroke-width='0.6' stroke-opacity='0.45'/%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(16,185,129,0.12),transparent_50%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#10b981]">
              {en ? "Systems for local shops" : "Sistemas para talleres locales"}
            </p>
            <h2
              id="offer-heading"
              className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-foreground md:text-5xl"
            >
              {en ? "What we actually build" : "Qué construimos de verdad"}
            </h2>
            <p className="mt-4 max-w-xl text-base text-zinc-400 md:text-lg">
              {en ? "Intake to board to paid. English and Spanish." : "Captación, tablero, cobro. Inglés y español."}
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {points.map((p) => (
                <article key={p.title}>
                  <h3 className="text-sm font-black uppercase tracking-wide text-[#10b981] md:text-base">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.body}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <Link
                to="/book"
                className="inline-flex min-h-11 items-center justify-center bg-[#10b981] px-6 py-3 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950 hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "Book a call" : "Agende su llamada"}
              </Link>
              <Link
                to="/systems"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "See what you get" : "Vea qué obtiene"}
              </Link>
            </div>
          </div>

          <div className="min-w-0">
            <BoardProofMock compact />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
