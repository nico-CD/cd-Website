import { Link } from "react-router-dom";
import { BoardProofMock } from "@/components/BoardProofMock";
import { useTranslation } from "@/components/LanguageProvider";

/**
 * Product proof: the shop app. Board stays here, not in the hero.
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
              <span className="block">{en ? "Your shop." : "Su taller."}</span>
              <span className="block text-[#10b981]">{en ? "One shop app." : "Una app de taller."}</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-zinc-300 md:text-lg">
              {en
                ? "Your shop app intakes the work request and keeps it organized on the job board. English and Spanish."
                : "Su app de taller recibe el pedido y lo mantiene organizado en el tablero de trabajos. Inglés y español."}
            </p>

            <ul className="mt-8 space-y-4 text-sm leading-relaxed text-zinc-300 md:text-base">
              {(en
                ? [
                    "One shop app instead of texts and screenshots",
                    "Every open job in one owner view",
                    "Status stays current on the same screen",
                  ]
                : [
                    "Una app en vez de textos y capturas",
                    "Cada trabajo abierto en una sola vista",
                    "El estado se actualiza en la misma pantalla",
                  ]
              ).map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10b981]" aria-hidden />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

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
      </div>
    </section>
  );
};

export default OfferSection;
