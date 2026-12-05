import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HardHat, Snowflake, Sprout, Trash2, Wrench } from "lucide-react";
import { useTranslation } from "@/components/LanguageProvider";
import { TRADE_LINKS, hubTradeUrl } from "@/data/trades";

const TRADE_ICONS: Record<string, typeof Snowflake> = {
  hvac: Snowflake,
  waste: Trash2,
  construction: HardHat,
  landscaping: Sprout,
  custom: Wrench,
};

/** Trade strip: pick your trade → demo. Book stays the hard CTA. */
const VideoGate = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  return (
    <section
      id="engines"
      className="relative z-10 overflow-hidden border-t border-[#27272A] bg-background px-6 py-20 transition-colors duration-300 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.12),transparent_55%)]"
        aria-hidden
      />
      <div className="pointer-events-none absolute -right-10 bottom-[-12%] opacity-[0.06]" aria-hidden>
        <img src="/bull_PNGs/vect.bull.svg" alt="" className="h-64 w-64 object-contain" decoding="async" />
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-6xl"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-end lg:gap-16">
          <div>
            <h2 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white md:text-5xl lg:text-6xl">
              <span className="block">{en ? "Try a shop app." : "Pruebe una app."}</span>
              <span className="mt-1 block text-[#10b981]">{en ? "Pick your trade." : "Elija su oficio."}</span>
            </h2>
            <p className="mt-6 max-w-md text-base font-medium leading-relaxed text-zinc-400 md:text-lg">
              {en
                ? "Live shop apps for your trade. Customers book online, you manage the work on your phone. Most go live in 7-14 days."
                : "Apps de taller en vivo para su oficio. El cliente agenda en línea, usted maneja el trabajo en el teléfono. La mayoría sale en 7-14 días."}
            </p>
            <div className="mt-9">
              <Link
                to="/book"
                className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-base font-bold uppercase text-zinc-950 transition-colors hover:bg-[#0ea672]"
              >
                {en ? "Book a call" : "Agende su llamada"}
              </Link>
            </div>
          </div>

          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.16em] text-zinc-300">
              {en ? "Five shop-app demos" : "Cinco demos de app"}
            </p>
            <ul className="grid grid-cols-2 gap-4 sm:gap-5">
              {TRADE_LINKS.map((trade, index) => {
                const label = en ? trade.labelEn : trade.labelEs;
                const isCustom = trade.id === "custom";
                const Icon = TRADE_ICONS[trade.id] ?? Wrench;
                return (
                  <li
                    key={trade.id}
                    className={isCustom ? "col-span-2" : undefined}
                    style={{ animationDelay: `${index * 40}ms` }}
                  >
                    <a
                      href={hubTradeUrl(trade.hubTrade)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex min-h-[72px] items-center gap-3 rounded-md border px-4 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10b981]/55 hover:bg-[#10b981]/10 sm:min-h-[80px] sm:gap-3.5 sm:px-5 ${
                        isCustom
                          ? "border-[#10b981]/40 bg-[#10251c]/80 text-zinc-50"
                          : "border-white/15 bg-[#121214]/80 text-zinc-50"
                      }`}
                    >
                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          isCustom
                            ? "border-[#10b981]/45 bg-[#10b981]/15 text-[#10b981]"
                            : "border-white/10 bg-black/30 text-[#10b981] group-hover:border-[#10b981]/40"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="text-sm font-semibold tracking-wide sm:text-base">{label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default VideoGate;
