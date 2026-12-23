import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useTranslation } from "./LanguageProvider";
import { Link } from "react-router-dom";
import { TRY_PATH } from "@/data/trades";

const navLinkClass =
  "text-sm font-medium text-zinc-300 transition-colors hover:text-white";

const Navbar = () => {
  const { lang, setLanguage, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const en = lang === "en";

  const links = [
    { to: "/tools", label: en ? "Calculators" : "Calculadoras" },
    { to: "/resources", label: t.nav.articles },
    { to: "/faq", label: t.nav.faq },
    { to: "/about", label: en ? "About" : "Nosotros" },
  ];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (target && !document.getElementById("site-nav")?.contains(target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
    };
  }, [open]);

  return (
    <motion.nav
      id="site-nav"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-xl transition-all duration-300"
    >
      {open
        ? createPortal(
            <button
              type="button"
              aria-label={en ? "Close menu" : "Cerrar menú"}
              className="fixed inset-0 z-40 bg-black/55 lg:hidden"
              onClick={() => setOpen(false)}
            />,
            document.body,
          )
        : null}
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 md:px-8">
        <Link
          to="/"
          className="group flex min-w-0 cursor-pointer items-center gap-2 sm:gap-3"
          onClick={() => setOpen(false)}
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden sm:h-10 sm:w-10">
            <img
              src="/bull_PNGs/vect.bull.svg"
              alt=""
              className="h-full w-full object-contain transition-transform group-hover:scale-105"
            />
          </div>
          <span className="truncate text-sm font-semibold text-foreground">
            Carrillo Dynamics
          </span>
        </Link>

        {/* Desktop: full chrome */}
        <div className="hidden items-center gap-3 lg:flex lg:gap-4">
          <nav className="mr-1 flex items-center gap-5 lg:gap-6" aria-label="Primary">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className={navLinkClass}>
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            to="/book"
            className="inline-flex min-h-10 items-center justify-center rounded-md bg-[#10b981] px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#0ea672]"
          >
            {en ? "Book" : "Agendar"}
          </Link>
          <button
            type="button"
            aria-label={en ? "Switch language to Spanish (ES)" : "Cambiar idioma a inglés (EN)"}
            className="inline-flex min-h-10 min-w-10 items-center justify-center border border-white/25 px-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/50 hover:text-white"
            onClick={() => setLanguage(en ? "es" : "en")}
          >
            {en ? "ES" : "EN"}
          </button>
        </div>

        {/* Mobile / tablet: brand + hamburger only */}
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-zinc-800 text-zinc-200 transition-colors hover:border-[#10b981] hover:text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? (en ? "Close menu" : "Cerrar menú") : en ? "Open menu" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="relative z-50 overflow-hidden border-t border-white/10 bg-[#07090c] lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4 sm:px-6" aria-label="Mobile">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-md px-3 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/5 hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                className="rounded-md px-3 py-3 text-left text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                onClick={() => {
                  setLanguage(en ? "es" : "en");
                  setOpen(false);
                }}
              >
                {en ? "Español" : "English"}
              </button>
              <Link
                to={TRY_PATH}
                className="mt-3 inline-flex min-h-12 items-center justify-center rounded-md border border-white/20 px-4 text-sm font-semibold text-zinc-100 transition-colors hover:border-[#10b981]/60 hover:text-white"
                onClick={() => setOpen(false)}
              >
                {en ? "Try a demo" : "Pruebe un demo"}
              </Link>
              <Link
                to="/book"
                className="mt-2 inline-flex min-h-12 items-center justify-center rounded-md bg-[#10b981] px-4 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#0ea672]"
                onClick={() => setOpen(false)}
              >
                {en ? "Book a call" : "Agende su llamada"}
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
