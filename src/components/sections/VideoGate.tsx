import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";
import { TRADE_LINKS, tryTradePath } from "@/data/trades";

const TRADE_SHOT: Record<string, string> = {
  hvac: "/proof/hvac-site-desktop.webp",
  waste: "/proof/waste-site-desktop.webp",
  construction: "/proof/construction-site-desktop.webp",
  landscaping: "/proof/landscaping-site-desktop.webp",
};

const VideoGate = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const demos = TRADE_LINKS.filter((t) => t.id !== "custom");
  const custom = TRADE_LINKS.find((t) => t.id === "custom");

  return (
    <section
      id="engines"
      className="relative z-10 scroll-mt-28 overflow-hidden px-6 pb-16 pt-10 md:pb-24 md:pt-14"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 88% 48%, rgba(16,185,129,0.14) 0%, transparent 58%), radial-gradient(ellipse 36% 42% at 72% 28%, rgba(56,189,248,0.06) 0%, transparent 70%)",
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
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white md:text-5xl lg:text-6xl">
            <span className="block">{en ? "Pick your trade." : "Elija su oficio."}</span>
            <span className="mt-1 block text-[#10b981]">{en ? "Try a shop app." : "Pruebe una app."}</span>
          </h2>
          <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-zinc-300 md:text-lg">
            {en
              ? "Open a live demo for your trade. Don't see yours? We make it custom."
              : "Abra un demo en vivo para su oficio. ¿No ve el suyo? Lo hacemos a medida."}
          </p>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {demos.map((trade) => {
            const label =
              trade.id === "construction"
                ? en
                  ? "Contracting"
                  : "Contratación"
                : en
                  ? trade.labelEn
                  : trade.labelEs;
            return (
              <li key={trade.id}>
                <a
                  href={tryTradePath(trade.hubTrade)}
                  className="group block overflow-hidden rounded-xl border border-white/15 bg-[#0c1117] transition-transform duration-200 hover:-translate-y-1 hover:border-[#10b981]/50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={TRADE_SHOT[trade.id]}
                      alt=""
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07090c] via-[#07090c]/20 to-transparent" />
                    <span className="absolute bottom-4 left-4 font-display text-2xl font-black uppercase text-white">
                      {label}
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>

        {custom ? (
          <Link
            to="/book?trade=custom"
            className="mt-4 flex min-h-[88px] items-center justify-between gap-4 rounded-xl border border-[#10b981]/40 bg-[#10b981]/10 px-5 py-5 text-left transition-colors hover:border-[#10b981]/70"
          >
            <span>
              <span className="block font-display text-xl font-black uppercase text-white">
                {en ? custom.labelEn : custom.labelEs}
              </span>
              <span className="mt-1 block text-sm text-zinc-300">
                {en ? "Book a call. We build it." : "Agende. Lo armamos."}
              </span>
            </span>
            <span className="text-sm font-black uppercase tracking-[0.14em] text-[#10b981]">
              {en ? "Book" : "Agendar"}
            </span>
          </Link>
        ) : null}
      </motion.div>
    </section>
  );
};

export default VideoGate;
