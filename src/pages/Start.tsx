import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { HardHat, Languages, Snowflake, Sprout, Trash2, Wrench } from "lucide-react";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { CalBooking } from "@/components/CalBooking";
import { useTranslation } from "@/components/LanguageProvider";
import { CALL_COVERS } from "@/data/callCovers";
import { DEMO_HUB_URL, TRADE_LINKS, hubTradeUrl } from "@/data/trades";

const TRADE_ICONS: Record<string, typeof Snowflake> = {
  hvac: Snowflake,
  waste: Trash2,
  construction: HardHat,
  landscaping: Sprout,
  custom: Wrench,
};

const TRADE_ACCENT: Record<string, string> = {
  hvac: "group-hover:border-sky-400/50",
  waste: "group-hover:border-amber-400/50",
  construction: "group-hover:border-orange-400/50",
  landscaping: "group-hover:border-lime-400/50",
  custom: "group-hover:border-[#10b981]/50",
};

/** Unlisted YouTube walk-through for business-card QR scanners. */
const DEMO_VIDEO_ID = "0dcWE4plkrY";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * QR-only landing. Not linked from the public homepage.
 * Card scanners arrive here directly.
 */
const Start = () => {
  const { lang, setLanguage } = useTranslation();
  const [searchParams] = useSearchParams();
  const en = lang === "en";
  const covers = CALL_COVERS[en ? "en" : "es"];
  const demos = TRADE_LINKS.filter((t) => t.id !== "custom");
  const custom = TRADE_LINKS.find((t) => t.id === "custom");

  const hubHome = useMemo(() => {
    const url = new URL(DEMO_HUB_URL);
    ["utm_source", "utm_medium", "utm_campaign", "src", "v"].forEach((key) => {
      const val = searchParams.get(key);
      if (val) url.searchParams.set(key, val);
    });
    return url.toString();
  }, [searchParams]);

  const copy = en
    ? {
        subtitle:
          "Seventy seconds on the shop apps we build for local operators. Then book a call or try a live trade demo.",
        videoTitle: "Carrillo Dynamics demo walk-through",
        bookCta: "Book a call",
        bookLead: "Fifteen minutes. Shop app made for you.",
        bookPitch: "No pitch deck.",
        pickTime: "Pick a time",
        demosTitle: "Pick your trade.",
        demosAccent: "Try a shop app.",
        demosBody: "Don't see yours? Reach out. We make it custom.",
        buildYours: "Build yours.",
        langToggle: "ES",
        langAria: "Switch language to Spanish (ES)",
      }
    : {
        subtitle:
          "Setenta segundos de las apps que armamos para operadores locales. Luego agende una llamada o pruebe un demo en vivo.",
        videoTitle: "Recorrido demo de Carrillo Dynamics",
        bookCta: "Agende su llamada",
        bookLead: "Quince minutos. App de taller hecha para usted.",
        bookPitch: "Sin presentación de ventas.",
        pickTime: "Elija una hora",
        demosTitle: "Elija su oficio.",
        demosAccent: "Pruebe una app.",
        demosBody: "¿No ve el suyo? Escribanos. Lo hacemos a medida.",
        buildYours: "Construya la suya.",
        langToggle: "EN",
        langAria: "Cambiar idioma a inglés (EN)",
      };

  const scrollToBook = () => {
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#07090c] font-sans text-foreground selection:bg-[#10b981]/10">
      <SEOManager isNoindex={true} />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 md:px-8">
          <a href="#main" className="group flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="relative h-9 w-9 shrink-0 overflow-hidden sm:h-10 sm:w-10">
              <img
                src="/bull_PNGs/vect.bull.svg"
                alt=""
                className="h-full w-full object-contain transition-transform group-hover:scale-105"
              />
            </div>
            <span className="truncate text-[11px] font-black uppercase tracking-[0.2em] text-foreground sm:text-xs">
              Carrillo Dynamics
            </span>
          </a>
          <button
            type="button"
            aria-label={copy.langAria}
            onClick={() => setLanguage(en ? "es" : "en")}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 border border-zinc-800 px-3 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-400 transition-all hover:border-[#10b981] hover:bg-zinc-900/50 hover:text-white"
          >
            <Languages className="h-3.5 w-3.5" aria-hidden />
            {copy.langToggle}
          </button>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="relative z-10 bg-[#07090c]">
        {/* Hero: brand + one line + video + CTA */}
        <section className="relative overflow-hidden px-6 pb-16 pt-28 md:pb-24 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 48% 38% at 14% 16%, rgba(16,185,129,0.14) 0%, transparent 58%), radial-gradient(ellipse 42% 40% at 88% 22%, rgba(16,185,129,0.1) 0%, transparent 62%)",
            }}
            aria-hidden
          />

          <motion.div
            className="relative z-10 mx-auto max-w-3xl"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
          >
            <h1 className="text-center font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white sm:text-5xl md:text-6xl">
              {en ? (
                <>
                  Watch the <span className="text-[#10b981]">demo.</span>
                </>
              ) : (
                <>
                  Vea el <span className="text-[#10b981]">demo.</span>
                </>
              )}
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-center text-base font-medium leading-relaxed text-zinc-300 md:mt-6 md:text-lg">
              {copy.subtitle}
            </p>

            <div className="relative mt-10 w-full overflow-hidden border border-white/15 bg-[#09090b] md:mt-12">
              <div className="relative aspect-video w-full">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}?rel=0`}
                  title={copy.videoTitle}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="mt-8 flex justify-center md:mt-10">
              <button
                type="button"
                onClick={scrollToBook}
                className="inline-flex min-h-14 w-full items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-base font-bold uppercase text-zinc-950 transition-colors hover:bg-[#0ea672] sm:w-auto"
              >
                {copy.bookCta}
              </button>
            </div>
          </motion.div>
        </section>

        {/* Book: covers + Cal, same language as /book */}
        <section id="book" className="relative scroll-mt-24 overflow-hidden px-6 pb-20 pt-10 md:pb-28 md:pt-16">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 44% 48% at 82% 30%, rgba(16,185,129,0.12) 0%, transparent 60%), radial-gradient(ellipse 36% 40% at 18% 78%, rgba(56,189,248,0.04) 0%, transparent 70%)",
            }}
            aria-hidden
          />

          <div className="relative z-10 mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease }}
              className="lg:sticky lg:top-28"
            >
              <h2 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white sm:text-5xl md:text-6xl">
                {en ? (
                  <>
                    <span className="block">Book your</span>
                    <span className="block text-[#10b981]">call.</span>
                  </>
                ) : (
                  <>
                    <span className="block">Agende su</span>
                    <span className="block text-[#10b981]">llamada.</span>
                  </>
                )}
              </h2>
              <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-zinc-300 md:mt-6 md:text-lg">
                <span className="block">{copy.bookLead}</span>
                <span className="mt-1 block text-zinc-400">{copy.bookPitch}</span>
              </p>

              <ol className="mt-10 space-y-0 border-t border-white/10 md:mt-12">
                {covers.map((c) => (
                  <li key={c.n} className="border-b border-white/10 py-5 md:py-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] font-bold text-[#10b981]/80">
                        {c.n.padStart(2, "0")}
                      </span>
                      <p className="font-display text-lg font-black uppercase tracking-normal text-white md:text-xl">
                        {c.title.replace(/\.$/, "")}
                      </p>
                    </div>
                    <p className="mt-2 pl-8 text-base leading-relaxed text-zinc-400 md:text-[1.05rem]">
                      {c.body}
                    </p>
                  </li>
                ))}
              </ol>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.06, ease }}
              className="relative"
            >
              <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-[#10b981]/90">
                {copy.pickTime}
              </p>
              <div className="overflow-hidden border border-white/15">
                <CalBooking />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Trades: same job as homepage VideoGate */}
        <section className="relative z-10 overflow-hidden px-6 pb-20 pt-16 md:pb-28 md:pt-24">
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
            transition={{ duration: 0.45, ease }}
          >
            <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-end lg:gap-16">
              <div>
                <h2 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white md:text-5xl lg:text-6xl">
                  <span className="block">{copy.demosTitle}</span>
                  <span className="mt-1 block text-[#10b981]">{copy.demosAccent}</span>
                </h2>
                <p className="mt-6 max-w-md text-base font-medium leading-relaxed text-zinc-300 md:text-lg">
                  {copy.demosBody}
                </p>
                <div className="mt-9">
                  <a
                    href={hubHome}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-base font-bold uppercase text-zinc-950 transition-colors hover:bg-[#0ea672]"
                  >
                    {copy.buildYours}
                  </a>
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
                {custom ? (
                  <Link
                    to="/book?trade=custom"
                    className="group flex min-h-[72px] items-center gap-4 rounded-lg border border-[#10b981]/40 bg-[#10251c]/80 px-5 py-5 text-zinc-50 transition-all duration-200 hover:-translate-y-1 hover:border-[#10b981]/60 hover:bg-[#10b981]/15"
                  >
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#10b981]/45 bg-[#10b981]/15 text-[#10b981]">
                      <Wrench className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="text-lg font-bold tracking-wide">
                      {en ? custom.labelEn : custom.labelEs}
                    </span>
                  </Link>
                ) : null}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Start;
