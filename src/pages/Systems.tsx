import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useTranslation } from "@/components/LanguageProvider";
import { Link } from "react-router-dom";
import { DEMO_HUB_URL } from "@/data/trades";

const Systems = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const blocks = en
    ? [
        {
          title: "Who it's for",
          body: "Local operators — waste, HVAC, plumbing, and the rest of the trades — who lose jobs to missed calls, paper dispatch, and money that never shows paid on one screen.",
        },
        {
          title: "What breaks today",
          body: "Leads die in voicemail. The board lives in someone's head. Drivers guess. Invoices lag. You work harder and still wonder where the cash went.",
        },
        {
          title: "What we ship",
          body: "Intake that lands on an owner board. Jobs that move with clear status. Money that shows paid. English and Spanish. Built around how your shop actually runs — not another generic login.",
        },
        {
          title: "How a 15-minute call works",
          body: "We map the bottlenecks. You leave with a baseline: what to automate first, what the demo proves, and what going live under your name looks like. No pitch deck.",
        },
      ]
    : [
        {
          title: "Para quién es",
          body: "Operadores locales — residuos, HVAC, plomería y demás oficios — que pierden trabajos por llamadas perdidas, despacho en papel y dinero que nunca aparece pagado en una sola pantalla.",
        },
        {
          title: "Qué falla hoy",
          body: "Los leads mueren en el buzón. El tablero vive en la cabeza de alguien. Los choferes adivinan. Las facturas se atrasan. Trabaja más y aún no sabe dónde quedó el efectivo.",
        },
        {
          title: "Qué entregamos",
          body: "Captación que cae en un tablero de dueño. Trabajos que avanzan con estado claro. Dinero que se ve pagado. Inglés y español. Hecho a cómo corre su taller — no otro login genérico.",
        },
        {
          title: "Cómo es la llamada de 15 minutos",
          body: "Mapeamos los cuellos de botella. Sale con un baseline: qué automatizar primero, qué prueba el demo y cómo se ve salir en vivo con su nombre. Sin pitch.",
        },
      ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOManager
        title={en ? "Systems we build" : "Sistemas que construimos"}
        description={
          en
            ? "Intake to owner board to paid. Systems for local service operators. Money made. Time saved. Jobs paid."
            : "De la captación al tablero de dueño al cobro. Sistemas para operadores locales. Dinero ganado. Tiempo ahorrado. Trabajos pagados."
        }
      />
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-28 md:pt-32">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#10b981]">
          {en ? "Systems" : "Sistemas"}
        </p>
        <h1 className="mt-3 font-display text-4xl font-black uppercase tracking-tight md:text-5xl">
          {en ? "Jobs paid." : "Trabajos pagados."}
        </h1>
        <p className="mt-4 text-lg font-medium text-zinc-300 md:text-xl">
          {en
            ? "We build the path from a lead hitting your shop to money in the account — with your name on the board."
            : "Construimos el camino desde que un lead llega a su taller hasta el dinero en la cuenta — con su nombre en el tablero."}
        </p>

        <div className="mt-14 space-y-12">
          {blocks.map((b) => (
            <section key={b.title}>
              <h2 className="text-xl font-black uppercase tracking-wide text-foreground md:text-2xl">
                {b.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-400 md:text-lg">{b.body}</p>
            </section>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-10 sm:flex-row sm:flex-wrap">
          <Link
            to="/book"
            className="inline-flex items-center justify-center rounded-md bg-[#10b981] px-6 py-3.5 text-sm font-bold uppercase text-zinc-950 hover:bg-[#0ea672]"
          >
            {en ? "Book a call" : "Agende su llamada"}
          </Link>
          <a
            href={DEMO_HUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-zinc-200 hover:border-[#10b981]/50"
          >
            {en ? "Try a demo" : "Prueba un demo"}
          </a>
          <Link
            to="/tools"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-zinc-200 hover:border-[#10b981]/50"
          >
            {en ? "Run the numbers" : "Haga las cuentas"}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Systems;
