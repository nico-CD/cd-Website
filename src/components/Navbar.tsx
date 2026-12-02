import { motion } from "framer-motion";
import { useTranslation } from "./LanguageProvider";
import { Link } from "react-router-dom";

const navLinkClass =
  "text-[11px] font-black uppercase tracking-[0.2em] text-zinc-400 transition-colors hover:text-[#10b981]";

const Navbar = () => {
  const { lang, setLanguage, t } = useTranslation();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between gap-3 border-b border-border bg-background/95 px-4 py-4 backdrop-blur-sm transition-all duration-300 sm:px-6 sm:py-5 md:px-8"
    >
      <Link to="/" className="group flex min-w-0 cursor-pointer items-center gap-2 sm:gap-4">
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
      </Link>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3 md:gap-4">
        <nav className="mr-1 hidden items-center gap-5 md:flex md:gap-6" aria-label="Primary">
          <Link to="/systems" className={navLinkClass}>
            {lang === "en" ? "What you get" : "Qué obtiene"}
          </Link>
          <Link to="/tools" className={navLinkClass}>
            {lang === "en" ? "Calculators" : "Calculadoras"}
          </Link>
          <Link to="/resources" className={navLinkClass}>
            {t.nav.articles}
          </Link>
          <Link to="/faq" className={navLinkClass}>
            {t.nav.faq}
          </Link>
        </nav>

        <Link
          to="/book"
          className="inline-flex min-h-10 items-center justify-center bg-[#10b981] px-3 text-[11px] font-black uppercase tracking-[0.16em] text-zinc-950 transition-colors hover:bg-[#0ea672] sm:min-h-11 sm:px-4"
        >
          {lang === "en" ? "Book" : "Agendar"}
        </Link>

        <button
          type="button"
          aria-label={lang === "en" ? "Switch language to Spanish (ES)" : "Cambiar idioma a inglés (EN)"}
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-zinc-800 px-3 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-400 transition-all hover:border-[#10b981] hover:bg-zinc-900/50 hover:text-white sm:px-4"
          onClick={() => setLanguage(lang === "en" ? "es" : "en")}
        >
          <span className="sm:hidden">{lang === "en" ? "ES" : "EN"}</span>
          <span className="hidden sm:inline">{lang === "en" ? "ES" : "EN"}</span>
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
