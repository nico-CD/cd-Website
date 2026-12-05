import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import SEOManager from "../components/SEOManager";
import { useTranslation } from "../components/LanguageProvider";

const NotFound = () => {
  const location = useLocation();
  const { lang } = useTranslation();
  const en = lang === "en";

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground selection:bg-[#10b981]/10">
      <SEOManager
        title={en ? "Wrong turn" : "Callejón equivocado"}
        description={en ? "That page isn't on the board." : "Esa página no está en el tablero."}
        isNoindex
      />
      <Navbar />

      <main id="main" tabIndex={-1} className="relative z-10 flex flex-grow flex-col items-center justify-center px-6 pb-24 pt-32">
        <div
          className="pointer-events-none fixed inset-0 z-[-1]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 40%, rgba(16, 185, 129, 0.08) 0%, transparent 55%)",
          }}
          aria-hidden
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="max-w-xl space-y-6 text-center"
        >
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#10b981]">404</p>
          <h1 className="font-display text-4xl font-black uppercase tracking-tight md:text-6xl">
            {en ? "Wrong turn, operator." : "Callejón equivocado."}
          </h1>
          <p className="text-lg font-medium leading-relaxed text-zinc-400">
            {en
              ? "That page isn't on the board. Happens. Let's get you back where the jobs are."
              : "Esa página no está en el tablero. Pasa. Volvamos a donde están los trabajos."}
          </p>
          <div className="flex flex-col items-center justify-center gap-3 pt-4 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#10b981] px-7 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950 transition-colors hover:bg-[#0ea672]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {en ? "Back to home" : "Volver al inicio"}
            </Link>
            <Link
              to="/book"
              className="inline-flex items-center border border-white/15 px-7 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-200 transition-colors hover:border-[#10b981]/50"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
