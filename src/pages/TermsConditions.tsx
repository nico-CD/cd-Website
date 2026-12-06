import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useTranslation } from "@/components/LanguageProvider";
import SEOManager from "@/components/SEOManager";

const ease = [0.16, 1, 0.3, 1] as const;

const TermsConditions = () => {
  const { lang, t } = useTranslation();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07090c] font-sans text-foreground selection:bg-[#10b981]/10">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 12% 18%, rgba(16,185,129,0.14) 0%, transparent 58%), radial-gradient(ellipse 42% 36% at 88% 12%, rgba(56,189,248,0.05) 0%, transparent 65%), radial-gradient(ellipse 48% 40% at 70% 78%, rgba(16,185,129,0.08) 0%, transparent 60%)",
        }}
        aria-hidden
      />

      <SEOManager
        title={lang === "en" ? "Terms of Service" : "Términos de Servicio"}
        description={t.termsOfService.titleMain}
      />
      <Navbar />

      <main
        id="main"
        tabIndex={-1}
        className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-24 pt-32 md:pb-28 md:pt-36"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
        >
          <h1 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block">{t.termsOfService.titleMain}</span>
            <span className="block text-[#10b981]">{t.termsOfService.titleAccent}</span>
          </h1>
          <p className="mt-5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 md:mt-6">
            {t.termsOfService.lastUpdated}
          </p>
        </motion.div>

        <motion.div
          className="mt-12 space-y-12 md:mt-16 md:space-y-14"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease }}
        >
          {t.termsOfService.sections.map((section, idx) => (
            <section key={idx} className="border-t border-white/10 pt-8 md:pt-10">
              <h2 className="font-display text-xl font-black uppercase tracking-normal text-white md:text-2xl">
                {section.title}
              </h2>
              <p className="mt-4 text-base font-medium leading-relaxed text-zinc-400 md:text-lg">
                {section.content}
              </p>
            </section>
          ))}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsConditions;
