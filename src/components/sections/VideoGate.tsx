import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";
import { DEMO_HUB_URL, TRADE_LINKS, hubTradeUrl } from "@/data/trades";

/** Trade strip: pick your trade → demo. Book stays the hard CTA. */
const VideoGate = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  return (
    <section
      id="engines"
      className="relative z-10 border-t border-[#27272A] bg-background px-6 py-16 transition-colors duration-300 md:py-24"
    >
      <motion.div
        className="relative z-10 mx-auto max-w-6xl"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative overflow-hidden border border-[#10b981]/25 bg-gradient-to-br from-[#10251c] via-[#0c0c0e] to-[#0c0c0e] px-6 py-12 sm:px-10 sm:py-14 md:px-12 md:py-16">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#10b981]/80 to-transparent" />

          <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start lg:gap-14">
            <div>
              <h2 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white md:text-5xl lg:text-6xl">
                <span className="block">{en ? "Your trade." : "Su oficio."}</span>
                <span className="block text-[#10b981]">{en ? "Your system." : "Su sistema."}</span>
              </h2>
              <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-zinc-400 md:text-lg">
                {en
                  ? "Open a live demo. See jobs paid. Book if it clicks."
                  : "Abra un demo en vivo. Vea trabajos pagados. Agende si le conviene."}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Link
                  to="/book"
                  className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-base font-bold uppercase text-zinc-950 transition-colors hover:bg-[#0ea672]"
                >
                  {en ? "Book a call" : "Agende su llamada"}
                </Link>
                <a
                  href={DEMO_HUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center text-base font-semibold text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline"
                >
                  {en ? "Try a demo" : "Prueba un demo"}
                </a>
              </div>
              <p className="mt-6 text-sm text-zinc-500">
                {en ? (
                  <>
                    Bring numbers to the call on{" "}
                    <Link to="/tools" className="text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline">
                      Tools
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    Lleve números a la llamada en{" "}
                    <Link to="/tools" className="text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline">
                      Herramientas
                    </Link>
                    .
                  </>
                )}
              </p>
            </div>

            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-wide text-zinc-300">
                {en ? "Pick a trade" : "Elija un oficio"}
              </p>
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5">
                {TRADE_LINKS.map((trade) => {
                  const label = en ? trade.labelEn : trade.labelEs;
                  const isCustom = trade.id === "custom";
                  return (
                    <li key={trade.id} className={isCustom ? "col-span-2 sm:col-span-3" : undefined}>
                      <a
                        href={hubTradeUrl(trade.hubTrade)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex min-h-[48px] items-center justify-center rounded-md border px-3 py-2.5 text-center text-sm font-semibold tracking-wide transition-colors ${
                          isCustom
                            ? "border-[#10b981]/45 bg-[#10251c]/95 text-zinc-50 hover:border-[#10b981]/70"
                            : "border-white/15 bg-[#121214]/92 text-zinc-50 hover:border-[#10b981]/45 hover:text-white"
                        }`}
                      >
                        {label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default VideoGate;
