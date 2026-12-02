import { Link } from "react-router-dom";
import { BoardProofMock } from "@/components/BoardProofMock";
import { useTranslation } from "@/components/LanguageProvider";

/**
 * Product proof on the homepage.
 * Job: show the board. How we work (next) owns the engagement path.
 */
const OfferSection = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  return (
    <section
      className="relative overflow-hidden border-b border-border bg-zinc-950 px-6 py-20 md:py-28"
      aria-labelledby="offer-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 24 0 L 0 0 0 24' fill='none' stroke='%2310b981' stroke-width='0.6' stroke-opacity='0.45'/%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_30%,rgba(16,185,129,0.16),transparent_55%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#10b981]">
              {en ? "The product" : "El producto"}
            </p>
            <h2
              id="offer-heading"
              className="mt-3 font-display text-3xl font-black uppercase tracking-tight text-foreground md:text-5xl"
            >
              {en ? "Your jobs. One board." : "Sus trabajos. Un tablero."}
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-300 md:text-lg">
              {en
                ? "Leads land here. Crew status lives here. Paid shows here. English and Spanish."
                : "Aquí caen los leads. Aquí vive el estado de la cuadrilla. Aquí se ve pagado. Inglés y español."}
            </p>

            <ul className="mt-8 space-y-3 text-sm text-zinc-400 md:text-base">
              {(en
                ? [
                    "No more hunting texts and screenshots",
                    "Owner view for every open job",
                    "Cash closes on the same screen",
                  ]
                : [
                    "Sin cazar textos ni capturas",
                    "Vista de dueño para cada trabajo abierto",
                    "El cobro cierra en la misma pantalla",
                  ]
              ).map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10b981]" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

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
                {en ? "See the full system" : "Vea el sistema completo"}
              </Link>
            </div>
          </div>

          <div className="min-w-0">
            <p className="mb-3 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500">
              {en ? "Live sample · owner board" : "Muestra en vivo · tablero de dueño"}
            </p>
            <BoardProofMock compact />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfferSection;
