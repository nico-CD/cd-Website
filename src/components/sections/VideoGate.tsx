import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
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
  const navigate = useNavigate();
  const [idea, setIdea] = useState("");
  const demos = TRADE_LINKS.filter((t) => t.id !== "custom");

  const submitIdea = (e: React.FormEvent) => {
    e.preventDefault();
    const q = idea.trim();
    navigate(q ? `/book?trade=custom&note=${encodeURIComponent(q.slice(0, 140))}` : "/book?trade=custom");
  };

  return (
    <section
      id="engines"
      className="relative z-10 overflow-hidden border-t border-[#27272A] bg-background px-6 py-20 transition-colors duration-300 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.12),transparent_55%)]"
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
            <ul className="grid grid-cols-2 gap-4 sm:gap-5">
              {demos.map((trade) => {
                const label = en ? trade.labelEn : trade.labelEs;
                const Icon = TRADE_ICONS[trade.id] ?? Wrench;
                const accent = TRADE_ACCENT[trade.id] ?? "";
                return (
                  <li key={trade.id}>
                    <a
                      href={hubTradeUrl(trade.hubTrade)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex min-h-[88px] items-center gap-3.5 rounded-lg border border-white/20 bg-gradient-to-br from-white/[0.07] to-[#121214] px-4 py-5 text-left text-zinc-50 transition-all duration-200 hover:-translate-y-1 hover:bg-[#10b981]/10 sm:min-h-[96px] sm:gap-4 sm:px-5 ${accent}`}
                    >
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/40 text-[#10b981] transition-colors group-hover:border-[#10b981]/50 group-hover:bg-[#10b981]/15">
                        <Icon className="h-6 w-6" aria-hidden />
                      </span>
                      <span className="text-base font-bold tracking-wide sm:text-lg">{label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <form
              onSubmit={submitIdea}
              className="rounded-lg border border-[#10b981]/45 bg-gradient-to-br from-[#10251c] to-[#0c0c0e] p-4 sm:p-5"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#10b981]/50 bg-[#10b981]/20 text-[#10b981]">
                  <Wrench className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-base font-bold text-zinc-50">
                    {en ? "Custom shop app" : "App a medida"}
                  </p>
                  <p className="text-sm text-zinc-300">
                    {en
                      ? "Drop your trade. Book a call. We map it."
                      : "Diganos su oficio. Agende. Lo mapeamos."}
                  </p>
                </div>
              </div>
              <label htmlFor="custom-trade-idea" className="sr-only">
                {en ? "Your trade or specialty" : "Su oficio o especialidad"}
              </label>
              <input
                id="custom-trade-idea"
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder={en ? "Towing, beauty, roofing…" : "Grúas, belleza, techos…"}
                className="mt-4 w-full rounded-md border border-white/20 bg-black/40 px-4 py-3 text-base text-white placeholder:text-zinc-500 outline-none focus-visible:border-[#10b981] focus-visible:ring-2 focus-visible:ring-[#10b981]/35"
              />
              <button
                type="submit"
                className="mt-3 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#10b981] px-5 text-sm font-black uppercase tracking-wider text-zinc-950 transition-colors hover:bg-[#0ea672]"
              >
                {en ? "Book a call — 15-min map + demo path" : "Agende — mapa de 15 min + demo"}
              </button>
              <p className="mt-2 text-center text-xs font-medium text-[#86efac]">
                {en ? "Candy for showing up: a clear build path, not a pitch deck." : "Premio por aparecer: un camino claro, no un pitch."}
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default VideoGate;
