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
          n: "01",
          title: "Who it's for",
          body: "Local operators, waste, HVAC, plumbing, and the rest of the trades who lose jobs to missed calls, paper dispatch, and money that never shows paid on one screen.",
        },
        {
          n: "02",
          title: "What breaks today",
          body: "Leads die in voicemail. The board lives in someone's head. Drivers guess. Invoices lag. You work harder and still wonder where the cash went.",
        },
        {
          n: "03",
          title: "What we ship",
          body: "Intake that lands on an owner board. Jobs that move with clear status. Money that shows paid. English and Spanish. Built around how your shop actually runs, not another generic login.",
        },
        {
          n: "04",
          title: "How a 15-minute call works",
          body: "We map the bottlenecks. You leave with a baseline: what to automate first, what the demo proves, and what going live under your name looks like. No pitch deck.",
        },
      ]
    : [
        {
          n: "01",
          title: "Para quién es",
          body: "Operadores locales, residuos, HVAC, plomería y demás oficios que pierden trabajos por llamadas perdidas, despacho en papel y dinero que nunca termina pagado en una sola pantalla.",
        },
        {
          n: "02",
          title: "Qué falla hoy",
          body: "Los leads mueren en el buzón. El tablero vive en la cabeza de alguien. Los choferes adivinan. Las facturas se atrasan. Trabaja más y aún no sabe dónde quedó el efectivo.",
        },
        {
          n: "03",
          title: "Qué entregamos",
          body: "Captación que cae en un tablero de dueño. Trabajos que avanzan con estado claro. Dinero que se ve pagado. Inglés y español. Hecho a cómo corre su taller, no otro login genérico.",
        },
        {
          n: "04",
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
      <main id="main" tabIndex={-1}>
        <section className="relative overflow-hidden border-b border-white/10 px-6 pb-16 pt-28 md:pb-20 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.2]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 24 0 L 0 0 0 24' fill='none' stroke='%2310b981' stroke-width='0.6' stroke-opacity='0.45'/%3E%3C/svg%3E")`,
            }}
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(16,185,129,0.14),transparent_50%)]" aria-hidden />
          <div className="relative mx-auto max-w-5xl">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#10b981]">
              {en ? "Systems" : "Sistemas"}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
              {en ? "Jobs paid." : "Trabajos pagados."}
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-zinc-300 md:text-xl">
              {en
                ? "We build the path from a lead hitting your shop to money in the account, with your name on the board."
                : "Construimos el camino desde que un lead llega a su taller hasta el dinero en la cuenta, con su nombre en el tablero."}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-16 md:py-20">
          <div className="grid gap-4 md:grid-cols-2">
            {blocks.map((b) => (
              <article
                key={b.title}
                className="border border-white/10 bg-zinc-950/40 p-6 transition-colors hover:border-[#10b981]/35 md:p-8"
              >
                <p className="font-mono text-sm font-bold text-[#10b981]/70">{b.n}</p>
                <h2 className="mt-3 text-xl font-black uppercase tracking-tight text-foreground md:text-2xl">
                  {b.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">{b.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-10 sm:flex-row sm:flex-wrap">
            <Link
              to="/book"
              className="inline-flex items-center justify-center bg-[#10b981] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950 hover:bg-[#0ea672]"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
            <a
              href={DEMO_HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-white/15 px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-200 hover:border-[#10b981]/50"
            >
              {en ? "Try a demo" : "Prueba un demo"}
            </a>
            <Link
              to="/tools"
              className="inline-flex items-center justify-center border border-white/15 px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-200 hover:border-[#10b981]/50"
            >
              {en ? "Run the numbers" : "Haga las cuentas"}
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Systems;
