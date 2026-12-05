import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ExternalLink, HardHat, Languages, Snowflake, Sprout, Trash2, Wrench } from "lucide-react";
import { InlineWidget } from "react-calendly";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useTranslation } from "@/components/LanguageProvider";
import { DEMO_HUB_URL, TRADE_LINKS, hubTradeUrl } from "@/data/trades";

const TRADE_ICONS: Record<string, typeof Snowflake> = {
  hvac: Snowflake,
  waste: Trash2,
  construction: HardHat,
  landscaping: Sprout,
  custom: Wrench,
};

/** Unlisted YouTube walk-through for business-card QR scanners. */
const DEMO_VIDEO_ID = "0dcWE4plkrY";

/**
 * QR-only landing. Not linked from the public homepage.
 * Card scanners arrive here directly.
 */
const Start = () => {
  const { lang, setLanguage } = useTranslation();
  const [searchParams] = useSearchParams();
  const [calendlyHeight, setCalendlyHeight] = useState(630);

  useEffect(() => {
    const syncHeight = () => {
      setCalendlyHeight(window.innerWidth < 640 ? 720 : window.innerWidth < 768 ? 680 : 630);
    };
    syncHeight();
    window.addEventListener("resize", syncHeight);
    return () => window.removeEventListener("resize", syncHeight);
  }, []);

  const hubHome = useMemo(() => {
    const url = new URL(DEMO_HUB_URL);
    ["utm_source", "utm_medium", "utm_campaign", "src", "v"].forEach((key) => {
      const val = searchParams.get(key);
      if (val) url.searchParams.set(key, val);
    });
    return url.toString();
  }, [searchParams]);

  const copy =
    lang === "en"
      ? {
          title: "Watch the demo.",
          titleAccent: "Book a call.",
          subtitle:
            "70-second walkthrough of the shop apps we engineer for local operators. Then book a call or open our five live demos.",
          videoTitle: "Carrillo Dynamics demo walk-through",
          bookPrimary: "Book a call",
          demosEyebrow: "Pick your trade.",
          demosBody: "Don't see yours? Reach out. We make it custom.",
          openHub: "Build yours.",
          bookTitleLead: "Book your",
          bookTitleAccent: "15-min call",
          bookBody:
            "We'll map the bottlenecks and lock your shop-app baseline: the site customers use, and the phone board you use to run the shop. Most go live in 7-14 days.",
          langToggle: "ES",
        }
      : {
          title: "Vea el demo.",
          titleAccent: "Agende una llamada.",
          subtitle:
            "Recorrido de 70 segundos de las apps que armamos para operadores locales. Luego agende una llamada o abra nuestros cinco demos en vivo.",
          videoTitle: "Recorrido demo de Carrillo Dynamics",
          bookPrimary: "Agende su llamada",
          demosEyebrow: "Elija su oficio.",
          demosBody: "¿No ve el suyo? Escribanos. Lo hacemos a medida.",
          openHub: "Construya la suya.",
          bookTitleLead: "Agende su",
          bookTitleAccent: "llamada de 15 min",
          bookBody:
            "Vemos los cuellos de botella y fijamos la base de su app de taller: el sitio donde el cliente pide, y el tablero en el teléfono con el que usted corre el taller. La mayoría sale en 7-14 días.",
          langToggle: "EN",
        };

  const scrollToBook = () => {
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-background font-sans text-foreground selection:bg-[#10b981]/10">
      <SEOManager isNoindex={true} />

      <header className="sticky top-0 z-50 flex h-14 items-center border-b border-[#27272A] bg-background/90 px-4 backdrop-blur-md sm:h-16 sm:px-6">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <img src="/bull_PNGs/vect.bull.svg" alt="" className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
            <span className="truncate font-display text-base font-black tracking-tighter sm:text-lg">
              CARRILLO <span className="text-[#10b981]">DYNAMICS</span>
            </span>
          </div>
          <button
            type="button"
            onClick={() => setLanguage(lang === "en" ? "es" : "en")}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-zinc-200 transition-colors hover:border-[#10b981]/50 hover:text-[#10b981]"
          >
            <Languages className="h-3.5 w-3.5" />
            {copy.langToggle}
          </button>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="relative z-10">
        <div
          className="pointer-events-none absolute inset-0 bg-repeat opacity-[0.22]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 24 0 L 0 0 0 24' fill='none' stroke='%2310b981' stroke-width='0.6' stroke-opacity='0.45'/%3E%3C/svg%3E")`,
          }}
        />
        <div className="pointer-events-none absolute left-1/2 top-20 h-64 w-[28rem] -translate-x-1/2 rounded-full bg-[#10b981]/10 blur-[90px]" />

        <section className="relative px-4 pb-10 pt-10 sm:px-6 sm:pb-14 sm:pt-14">
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.92] tracking-tighter sm:text-6xl md:text-7xl">
              <span className="block text-foreground">{copy.title}</span>
              <span className="mt-3 block text-[#10b981]">{copy.titleAccent}</span>
            </h1>
            <p className="mx-auto mt-10 max-w-lg text-base font-medium leading-relaxed text-zinc-400 sm:mt-12 sm:text-lg">
              {copy.subtitle}
            </p>

            <div className="relative mt-8 w-full overflow-hidden border border-[#27272A] bg-[#09090b]">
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

            <button
              type="button"
              onClick={scrollToBook}
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-base font-bold uppercase text-zinc-950 transition-colors hover:bg-[#0ea672] sm:w-auto"
            >
              {copy.bookPrimary}
            </button>
          </div>
        </section>

        <section
          id="book"
          className="relative z-10 scroll-mt-20 border-t border-[#27272A] px-4 pb-10 pt-14 sm:px-6 sm:pb-12 sm:pt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 mx-auto w-full max-w-4xl"
          >
            <div className="mb-5 text-center">
              <h2 className="font-display text-4xl font-black uppercase leading-[0.92] tracking-tighter sm:text-5xl md:text-6xl">
                <span className="block text-foreground">{copy.bookTitleLead}</span>
                <span className="mt-3 block text-[#10b981]">{copy.bookTitleAccent}</span>
              </h2>
              <p className="mx-auto mt-10 max-w-xl text-base font-medium text-zinc-400 sm:mt-12">
                {copy.bookBody}
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#27272A] bg-white leading-[0] [&_iframe]:block">
              <InlineWidget
                url={`https://calendly.com/nico-carrillodynamics/15-minute-strategy-session?hide_event_type_details=1&hide_gdpr_banner=1&locale=${lang === "en" ? "en" : "es"}`}
                styles={{
                  height: `${calendlyHeight}px`,
                  minWidth: "100%",
                  width: "100%",
                  border: "none",
                  overflow: "hidden",
                }}
                pageSettings={{
                  backgroundColor: "ffffff",
                  hideEventTypeDetails: true,
                  hideLandingPageDetails: true,
                  primaryColor: "10b981",
                  textColor: "1a1a1a",
                }}
              />
            </div>
          </motion.div>
        </section>

        <section className="relative z-10 overflow-hidden border-t border-[#27272A] px-4 py-20 sm:px-6 sm:py-24">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.12),transparent_55%)]"
            aria-hidden
          />
          <div className="pointer-events-none absolute -right-8 bottom-[-10%] opacity-[0.06]" aria-hidden>
            <img src="/bull_PNGs/vect.bull.svg" alt="" className="h-56 w-56 object-contain" decoding="async" />
          </div>

          <div className="relative z-10 mx-auto grid max-w-4xl gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:items-end md:gap-14">
            <div className="space-y-6 text-center md:text-left">
              <h2 className="font-display text-3xl font-black uppercase tracking-tighter text-white sm:text-4xl md:text-5xl">
                <span className="block">{copy.demosEyebrow}</span>
                <span className="mt-1 block text-[#10b981]">
                  {lang === "en" ? "Try a shop app." : "Pruebe una app."}
                </span>
              </h2>
              <p className="mx-auto max-w-md text-base font-medium leading-relaxed text-zinc-400 md:mx-0">
                {copy.demosBody}
              </p>
              <a
                href={hubHome}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#10b981] px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-zinc-950 transition-colors hover:bg-[#0ea672] sm:w-auto"
              >
                {copy.openHub}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div>
              <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.16em] text-zinc-300 md:text-left">
                {lang === "en" ? "Available trades" : "Oficios disponibles"}
              </p>
              <ul className="grid grid-cols-2 gap-3 sm:gap-4">
                {TRADE_LINKS.map((trade) => {
                  const label = lang === "en" ? trade.labelEn : trade.labelEs;
                  const isCustom = trade.id === "custom";
                  const Icon = TRADE_ICONS[trade.id] ?? Wrench;
                  const className = `group flex min-h-[64px] items-center gap-3 rounded-md border px-3.5 py-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#10b981]/55 hover:bg-[#10b981]/10 ${
                    isCustom
                      ? "border-[#10b981]/40 bg-[#10251c]/80 text-zinc-50"
                      : "border-white/15 bg-[#121214]/80 text-zinc-50"
                  }`;
                  const icon = (
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border transition-colors ${
                        isCustom
                          ? "border-[#10b981]/45 bg-[#10b981]/15 text-[#10b981]"
                          : "border-white/10 bg-black/30 text-[#10b981] group-hover:border-[#10b981]/40"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                  );
                  return (
                    <li key={trade.id} className={isCustom ? "col-span-2" : undefined}>
                      {isCustom ? (
                        <Link to="/book?trade=custom" className={className}>
                          {icon}
                          <span className="text-sm font-semibold tracking-wide">{label}</span>
                        </Link>
                      ) : (
                        <a
                          href={hubTradeUrl(trade.hubTrade)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={className}
                        >
                          {icon}
                          <span className="text-sm font-semibold tracking-wide">{label}</span>
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Start;
