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

const TRADE_ACCENT: Record<string, string> = {
  hvac: "group-hover:shadow-[0_12px_40px_-16px_rgba(56,189,248,0.55)] group-hover:border-sky-400/50",
  waste: "group-hover:shadow-[0_12px_40px_-16px_rgba(245,166,35,0.55)] group-hover:border-amber-400/50",
  construction: "group-hover:shadow-[0_12px_40px_-16px_rgba(249,115,22,0.55)] group-hover:border-orange-400/50",
  landscaping: "group-hover:shadow-[0_12px_40px_-16px_rgba(132,204,22,0.55)] group-hover:border-lime-400/50",
  custom: "group-hover:shadow-[0_12px_40px_-16px_rgba(16,185,129,0.55)]",
};

/** Trade strip: pick your trade → demo. */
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
              <span className="block">{en ? "Pick your trade." : "Elija su oficio."}</span>
              <span className="mt-1 block text-[#10b981]">{en ? "Try a shop app." : "Pruebe una app."}</span>
            </h2>
            <p className="mt-6 max-w-md text-base font-medium leading-relaxed text-zinc-400 md:text-lg">
              {en
                ? "We've built for these trades. Don't see yours? Reach out. We make it happen."
                : "Ya construimos para estos oficios. ¿No ve el suyo? Escribanos. Lo hacemos realidad."}
            </p>
            <div className="mt-9">
              <Link
                to="/book"
                className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-base font-bold uppercase text-zinc-950 transition-colors hover:bg-[#0ea672]"
              >
                {en ? "Want this for your shop?" : "¿Quiere esto para su taller?"}
              </Link>
            </div>
          </div>

          <div>
            <ul className="grid grid-cols-2 gap-4 sm:gap-5">
              {TRADE_LINKS.map((trade) => {
                const label = en ? trade.labelEn : trade.labelEs;
                const isCustom = trade.id === "custom";
                const Icon = TRADE_ICONS[trade.id] ?? Wrench;
                const accent = TRADE_ACCENT[trade.id] ?? "";
                return (
                  <li key={trade.id} className={isCustom ? "col-span-2" : undefined}>
                    <a
                      href={hubTradeUrl(trade.hubTrade)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex min-h-[88px] items-center gap-3.5 rounded-lg border px-4 py-5 text-left transition-all duration-200 hover:-translate-y-1 sm:min-h-[96px] sm:gap-4 sm:px-5 ${accent} ${
                        isCustom
                          ? "border-[#10b981]/50 bg-gradient-to-br from-[#10251c] to-[#0c0c0e] text-zinc-50"
                          : "border-white/20 bg-gradient-to-br from-white/[0.07] to-[#121214] text-zinc-50 hover:bg-[#10b981]/10"
                      }`}
                    >
                      <span
                        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isCustom
                            ? "border-[#10b981]/50 bg-[#10b981]/20 text-[#10b981]"
                            : "border-white/15 bg-black/40 text-[#10b981] group-hover:border-[#10b981]/50 group-hover:bg-[#10b981]/15"
                        }`}
                      >
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <span className="text-base font-bold tracking-wide sm:text-lg">{label}</span>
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
