import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { CalBooking } from "@/components/CalBooking";
import { useTranslation } from "@/components/LanguageProvider";
import { CALL_COVERS } from "@/data/callCovers";

/** Close page: promise + Cal.com. Call covers live here. */
const Book = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const covers = CALL_COVERS[en ? "en" : "es"];

  const bookLead = en
    ? "Fifteen minutes. Shop app made for you."
    : "Quince minutos. App de taller hecha para usted.";
  const bookPitch = en ? "No pitch deck." : "Sin presentación de ventas.";
  const bookLine = `${bookLead} ${bookPitch}`;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#07090c] font-sans text-foreground selection:bg-[#10b981]/10">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 48% 38% at 14% 16%, rgba(16,185,129,0.14) 0%, transparent 58%), radial-gradient(ellipse 42% 40% at 88% 22%, rgba(16,185,129,0.1) 0%, transparent 62%), radial-gradient(ellipse 40% 36% at 70% 80%, rgba(56,189,248,0.04) 0%, transparent 65%)",
        }}
        aria-hidden
      />

      <SEOManager
        title={en ? "Book a call" : "Agende su llamada"}
        description={bookLine}
      />
      <Navbar />

      <main id="main" tabIndex={-1} className="relative z-10 pb-20 pt-28 md:pb-28 md:pt-36">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-28"
          >
            <h1 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white sm:text-5xl md:text-6xl lg:text-7xl">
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
            </h1>
            <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-zinc-300 md:mt-6 md:text-lg">
              <span className="block">{bookLead}</span>
              <span className="mt-1 block text-zinc-400">{bookPitch}</span>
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
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-[#10b981]/90">
              {en ? "Pick a time" : "Elija una hora"}
            </p>
            <div className="overflow-hidden border border-white/15">
              <CalBooking />
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Book;
