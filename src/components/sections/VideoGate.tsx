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
  custom: "group-hover:shadow-[0_12px_40px_-16px_rgba(16,185,129,0.55)] group-hover:border-[#10b981]/50",
};

/** Trade strip: pick your trade → demo. Custom → book. */
const VideoGate = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const demos = TRADE_LINKS.filter((t) => t.id !== "custom");
  const custom = TRADE_LINKS.find((t) => t.id === "custom");

  return (
    <section
      id="engines"
      className="relative z-10 overflow-hidden px-6 pb-20 pt-16 transition-colors duration-300 md:pb-28 md:pt-24"
    >
      {/* Local trade glow only. Continuous page base lives on <main>. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 88% 48%, rgba(16,185,129,0.16) 0%, transparent 58%), radial-gradient(ellipse 36% 42% at 72% 28%, rgba(56,189,248,0.06) 0%, transparent 70%), radial-gradient(ellipse 34% 40% at 78% 78%, rgba(132,204,22,0.06) 0%, transparent 70%)",
        }}
        aria-hidden
      />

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
            <p className="mt-6 max-w-md text-base font-medium leading-relaxed text-zinc-300 md:text-lg">
              {en
                ? "Don't see yours? Reach out. We make it custom."
                : "¿No ve el suyo? Escribanos. Lo hacemos a medida."}
            </p>
            <div className="mt-9">
              <Link
                to="/book"
                className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-base font-bold uppercase text-zinc-950 transition-colors hover:bg-[#0ea672]"
              >
                {en ? "Build yours." : "Construya la suya."}
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <ul className="grid grid-cols-2 gap-3 sm:gap-5">
              {demos.map((trade) => {
                const label =
                  trade.id === "construction"
                    ? en
                      ? "Contracting"
                      : "Contratación"
                    : en
                      ? trade.labelEn
                      : trade.labelEs;
                const Icon = TRADE_ICONS[trade.id] ?? Wrench;
                const accent = TRADE_ACCENT[trade.id] ?? "";
                return (
                  <li key={trade.id}>
                    <a
                      href={hubTradeUrl(trade.hubTrade)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex min-h-[88px] flex-col items-start gap-3 rounded-lg border border-white/20 bg-gradient-to-br from-white/[0.07] to-[#121214] px-3.5 py-4 text-left text-zinc-50 transition-all duration-200 hover:-translate-y-1 hover:bg-[#10b981]/10 sm:min-h-[96px] sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-5 ${accent}`}
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/40 text-[#10b981] transition-colors group-hover:border-[#10b981]/50 group-hover:bg-[#10b981]/15 sm:h-12 sm:w-12">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                      </span>
                      <span className="min-w-0 text-sm font-bold leading-snug tracking-wide sm:text-lg">
                        {label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {custom && (
              <Link
                to="/book?trade=custom"
                className={`group flex min-h-[88px] w-full items-center gap-3.5 rounded-lg border border-[#10b981]/45 bg-gradient-to-br from-[#10251c] to-[#0c0c0e] px-3.5 py-4 text-left text-zinc-50 transition-all duration-200 hover:-translate-y-1 hover:border-[#10b981]/70 sm:min-h-[96px] sm:gap-4 sm:px-5 sm:py-5 ${TRADE_ACCENT.custom}`}
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#10b981]/50 bg-[#10b981]/20 text-[#10b981] sm:h-12 sm:w-12">
                  <Wrench className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold tracking-wide sm:text-lg">
                    {en ? custom.labelEn : custom.labelEs}
                  </span>
                  <span className="mt-0.5 block text-xs text-zinc-300 sm:text-sm">
                    {en ? "Book a call. We build it." : "Agende. Lo armamos."}
                  </span>
                </span>
              </Link>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default VideoGate;
