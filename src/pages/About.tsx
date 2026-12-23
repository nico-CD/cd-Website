import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useTranslation } from "@/components/LanguageProvider";
import { TRY_PATH } from "@/data/trades";

const ease = [0.16, 1, 0.3, 1] as const;

const About = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const facts = en
    ? [
        { label: "Legal name", value: "Carrillo Dynamics LLC" },
        { label: "Category", value: "Operations and automation engineering agency" },
        { label: "Based in", value: "Chicago, Illinois" },
        { label: "Founded", value: "2026" },
        { label: "Owner", value: "Nico Carrillo" },
        { label: "Languages", value: "English and Spanish" },
      ]
    : [
        { label: "Nombre legal", value: "Carrillo Dynamics LLC" },
        { label: "Categoría", value: "Agencia de ingeniería de operaciones y automatización" },
        { label: "Sede", value: "Chicago, Illinois" },
        { label: "Fundada", value: "2026" },
        { label: "Dueño", value: "Nico Carrillo" },
        { label: "Idiomas", value: "Inglés y español" },
      ];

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
        title={en ? "About" : "Nosotros"}
        description={
          en
            ? "Carrillo Dynamics LLC is an operations and automation engineering agency in Chicago. We build shop apps for trades. English and Spanish."
            : "Carrillo Dynamics LLC es una agencia de ingeniería de operaciones y automatización en Chicago. Construimos apps de taller para oficios. Inglés y español."
        }
        canonicalPath="/about"
      />
      <Navbar />

      <main id="main" tabIndex={-1} className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-24 pt-32 md:pb-28 md:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease }}
        >
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#10b981]">
            {en ? "Chicago, Illinois" : "Chicago, Illinois"}
          </p>
          <h1 className="mt-3 font-display text-4xl font-black uppercase leading-[1.05] tracking-normal text-white sm:text-5xl md:text-6xl">
            <span className="block">{en ? "Carrillo Dynamics" : "Carrillo Dynamics"}</span>
            <span className="mt-1 block text-[#10b981]">
              {en ? "Operations and automation engineering." : "Ingeniería de operaciones y automatización."}
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-zinc-300 md:text-lg">
            {en
              ? "Carrillo Dynamics LLC is an operations and automation engineering agency. We build shop apps for trades: the site clients use to request work, and the board the owner uses to run every job through paid."
              : "Carrillo Dynamics LLC es una agencia de ingeniería de operaciones y automatización. Construimos apps de taller para oficios: el sitio que usan los clientes para pedir trabajo, y el tablero con el que el dueño corre cada trabajo hasta el cobro."}
          </p>
        </motion.div>

        <motion.dl
          className="mt-12 grid gap-px overflow-hidden border border-white/15 bg-white/10 sm:grid-cols-2"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease }}
        >
          {facts.map((fact) => (
            <div key={fact.label} className="bg-[#0c1117] px-5 py-5">
              <dt className="text-[11px] font-black uppercase tracking-[0.16em] text-zinc-400">{fact.label}</dt>
              <dd className="mt-2 text-base font-semibold text-white">{fact.value}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.section
          className="mt-14"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease }}
        >
          <h2 className="font-display text-2xl font-black uppercase tracking-normal text-white md:text-3xl">
            {en ? "What we build" : "Lo que construimos"}
          </h2>
          <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-zinc-300 md:text-lg">
            {en
              ? "Shop apps for HVAC, waste, contracting, landscaping, and custom trades. Clients request the work. The shop runs the day from one board. The work is tailored to the shop, in English, Spanish, or both."
              : "Apps de taller para HVAC, residuos, contratación, paisajismo y oficios a medida. Los clientes piden el trabajo. El taller corre el día desde un tablero. El trabajo se hace a la medida del taller, en inglés, español o ambos."}
          </p>
        </motion.section>

        <motion.section
          className="mt-12"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease }}
        >
          <h2 className="font-display text-2xl font-black uppercase tracking-normal text-white md:text-3xl">
            {en ? "Who runs it" : "Quién lo dirige"}
          </h2>
          <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-zinc-300 md:text-lg">
            {en
              ? "Nico Carrillo owns Carrillo Dynamics LLC. He came from field work: landscaping, automotive, and high-rise tenant improvement. The company builds the intake, boards, and follow-through that keep a shop paid."
              : "Nico Carrillo es dueño de Carrillo Dynamics LLC. Viene del trabajo de campo: paisajismo, mecánica y mejoras en rascacielos. La compañía construye la captación, los tableros y el seguimiento que mantienen pagado a un taller."}
          </p>
          <p className="mt-4 text-sm text-zinc-400">
            <a
              href="https://www.linkedin.com/company/carrillo-dynamics-llc"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-zinc-200 underline decoration-white/20 underline-offset-4 hover:text-[#10b981]"
            >
              LinkedIn
            </a>
            <span className="px-2 text-zinc-600">·</span>
            <a
              href="mailto:engineering@carrillodynamics.com"
              className="font-semibold text-zinc-200 underline decoration-white/20 underline-offset-4 hover:text-[#10b981]"
            >
              engineering@carrillodynamics.com
            </a>
          </p>
        </motion.section>

        <div className="mt-14 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Link
            to="/book"
            className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-sm font-black uppercase tracking-wider text-zinc-950 transition-colors hover:bg-[#0ea672] md:text-base"
          >
            {en ? "Book a call" : "Agende su llamada"}
          </Link>
          <Link
            to={TRY_PATH}
            className="inline-flex min-h-14 items-center justify-center rounded-md border border-white/25 px-8 py-4 text-sm font-black uppercase tracking-wider text-zinc-100 transition-colors hover:border-[#10b981]/60 hover:text-white md:text-base"
          >
            {en ? "Try a demo" : "Pruebe un demo"}
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
