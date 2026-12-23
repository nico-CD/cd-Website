import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from "@/components/LanguageProvider";

const FAQPage = () => {
  const { lang, t } = useTranslation();
  const en = lang === "en";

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
        title={en ? "FAQ" : "Preguntas frecuentes"}
        description={
          en
            ? "Everything you need to know about shop apps, automations, and working with Carrillo Dynamics."
            : "Todo lo que necesita saber sobre apps de taller, automatizaciones y trabajar con Carrillo Dynamics."
        }
      />
      <Navbar />

      <main id="main" tabIndex={-1} className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-24 pt-32 md:pb-28 md:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block">{t.pageTitles.faq.main}</span>
            <span className="block text-[#10b981]">{t.pageTitles.faq.accent}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-zinc-400 md:mt-6 md:text-lg">
            {en
              ? "Straight answers on shop apps, intake, and working with us."
              : "Respuestas claras sobre apps de taller, captación y trabajar con nosotros."}
          </p>
        </motion.div>

        <motion.div
          className="mt-12 md:mt-16"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        >
          <Accordion type="single" collapsible className="w-full">
            {t.faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="border-0 border-b border-white/10 bg-transparent px-0 data-[state=open]:bg-transparent"
              >
                <AccordionTrigger className="py-6 text-left text-lg font-bold leading-snug tracking-normal text-zinc-200 hover:no-underline hover:text-white data-[state=open]:text-white md:py-7 md:text-xl [&>svg]:text-[#10b981]">
                  <span className="max-w-[92%] pr-3 normal-case">{faq.q}</span>
                </AccordionTrigger>
                <AccordionContent className="pb-7 text-base font-medium leading-relaxed text-zinc-400 md:pb-8 md:text-lg">
                  <p className="normal-case">{faq.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          className="mt-16 md:mt-20"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <p className="max-w-2xl text-2xl font-semibold leading-snug text-white md:text-3xl">
            {en ? "If we didn't answer your question here, call us." : "Si no respondimos su pregunta aquí, llámenos."}
          </p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg">
            {en
              ? "Book a call. We map what your shop needs."
              : "Agende su llamada. Mapeamos lo que su taller necesita."}
          </p>
          <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              to="/book"
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-sm font-black uppercase tracking-wider text-zinc-950 transition-colors hover:bg-[#0ea672] md:text-base"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
            <a
              href="/#try"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-md border border-white/25 px-8 py-4 text-sm font-black uppercase tracking-wider text-zinc-100 transition-colors hover:border-[#10b981]/60 hover:text-white md:text-base"
            >
              {en ? "Pick your trade" : "Elija su oficio"}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQPage;
