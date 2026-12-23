import { Mail, MapPin } from "lucide-react";
import { useTranslation } from "./LanguageProvider";
import { Link } from "react-router-dom";
import { TRY_PATH } from "@/data/trades";

const footerLinkClass =
  "text-sm font-medium text-zinc-300 transition-colors hover:text-white";

const Footer = () => {
  const { lang, t } = useTranslation();
  const en = lang === "en";

  const links = [
    { to: "/book", label: t.nav.strategy, accent: true },
    { to: TRY_PATH, label: en ? "Try a demo" : "Pruebe un demo" },
    { to: "/tools", label: en ? "Calculators" : "Calculadoras" },
    { to: "/resources", label: t.nav.articles },
    { to: "/about", label: en ? "About" : "Nosotros" },
    { to: "/faq", label: "FAQ" },
    { to: "/terms", label: t.nav.terms },
    { to: "/privacy", label: t.nav.privacy },
  ];

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#07090c] px-6 py-10 font-sans md:py-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/bull_PNGs/vect.bull.svg"
              alt=""
              className="h-8 w-8 object-contain"
            />
            <span className="text-sm font-semibold text-white">Carrillo Dynamics LLC</span>
          </div>
          <p className="mt-3 text-sm font-medium text-zinc-300">
            {en ? "Shop apps for trades." : "Apps de taller para oficios."}
          </p>
          <div className="mt-5 space-y-2 text-sm font-medium text-zinc-300">
            <a
              href="mailto:engineering@carrillodynamics.com"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" />
              {en ? "Email us" : "Escríbanos"}
            </a>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Chicago, IL
            </div>
          </div>
        </div>

        <nav
          className="grid grid-cols-2 gap-x-8 gap-y-3 self-start md:justify-self-end"
          aria-label={en ? "Footer" : "Pie de página"}
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={link.accent ? "text-sm font-medium text-[#10b981] transition-colors hover:text-[#0ea672]" : footerLinkClass}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
