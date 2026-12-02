import { Link } from "react-router-dom";
import { BoardProofMock } from "@/components/BoardProofMock";
import { useTranslation } from "@/components/LanguageProvider";
import { DEMO_HUB_URL } from "@/data/trades";

/**
 * Product proof: the system. Jobs paid is the outcome.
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
              <span className="block">{en ? "Your business." : "Su negocio."}</span>
              <span className="block text-[#10b981]">{en ? "One system." : "Una sistema."}</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-300 md:text-lg">
              {en
                ? "Leads land here. Job status updated. Jobs paid. English and Spanish."
                : "Aquí caen los leads. El estado del trabajo se actualiza. Trabajos pagados. Inglés y español."}
            </p>

            <ul className="mt-8 space-y-4 text-sm leading-relaxed text-zinc-400 md:text-base">
              {(en
                ? [
                    "One system instead of texts and screenshots",
                    "Every open job in one owner view",
                    "Jobs paid on the same screen",
                  ]
                : [
                    "Una sistema en vez de textos y capturas",
                    "Cada trabajo abierto en una sola vista",
                    "Trabajos pagados en la misma pantalla",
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
                className="inline-flex min-h-14 items-center justify-center bg-[#10b981] px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "Book a call" : "Agende su llamada"}
              </Link>
              <a
                href={DEMO_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center text-base font-semibold text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "Try a demo" : "Prueba un demo"}
              </a>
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
