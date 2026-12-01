import { useTranslation } from "@/components/LanguageProvider";

/**
 * WCAG 2.4.1 Bypass Blocks: first focusable element on every route.
 * Target is #main (each page's <main id="main">). Styles: .skip-link in index.css.
 */
const SkipLink = () => {
  const { lang } = useTranslation();
  return (
    <a href="#main" className="skip-link">
      {lang === "es" ? "Saltar al contenido" : "Skip to content"}
    </a>
  );
};

export default SkipLink;
