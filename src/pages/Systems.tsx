import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { BoardProofMock } from "@/components/BoardProofMock";
import { useTranslation } from "@/components/LanguageProvider";
import { Link } from "react-router-dom";
import { DEMO_HUB_URL } from "@/data/trades";

const Systems = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const path = en
    ? [
        { n: "01", title: "Lead hits the shop", body: "Web form, phone, or after-hours message. It does not die in a text thread." },
        { n: "02", title: "Lands on your board", body: "One owner view: who called, what they need, and who owns the next move." },
        { n: "03", title: "Crew moves", body: "Status you can trust: queued, out, on site, done. No guessing." },
        { n: "04", title: "Shows paid", body: "Money closes on the same board. That is the point of the system." },
      ]
    : [
        { n: "01", title: "El lead llega al taller", body: "Formulario, teléfono o mensaje fuera de horario. No se pierde en un chat." },
        { n: "02", title: "Cae en su tablero", body: "Una vista de dueño: quién llamó, qué necesita y quién sigue." },
        { n: "03", title: "La cuadrilla avanza", body: "Estado claro: en cola, en ruta, en sitio, listo. Sin adivinar." },
        { n: "04", title: "Se ve pagado", body: "El cobro cierra en el mismo tablero. Ese es el punto del sistema." },
      ];

  const outcomes = en
    ? [
        {
          title: "A clear baseline",
          body: "We map where jobs leak today: missed calls, paper dispatch, invoices that lag. You leave knowing what to fix first.",
        },
        {
          title: "A demo under your name",
          body: "See intake hit a board with your shop on it. English and Spanish. Built around how you actually run, not a generic login.",
        },
        {
          title: "A path to go live",
          body: "When you hire us, we engineer the system: capture, board, paid. Your brand on the door. Money you can see.",
        },
      ]
    : [
        {
          title: "Un baseline claro",
          body: "Mapeamos dónde se pierden trabajos hoy: llamadas perdidas, despacho en papel, facturas atrasadas. Sale sabiendo qué arreglar primero.",
        },
        {
          title: "Un demo con su nombre",
          body: "Vea la captación caer en un tablero con su taller. Inglés y español. Hecho a cómo corre de verdad, no un login genérico.",
        },
        {
          title: "Un camino a salir en vivo",
          body: "Cuando nos contrata, diseñamos el sistema: captación, tablero, pagado. Su marca en la puerta. Dinero que se ve.",
        },
      ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOManager
        title={en ? "Systems we build" : "Sistemas que construimos"}
        description={
          en
            ? "Systems for local shops. Intake to owner board to paid. Money made. Time saved. Jobs paid."
            : "Sistemas para talleres locales. De la captación al tablero al cobro. Dinero ganado. Tiempo ahorrado. Trabajos pagados."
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
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(16,185,129,0.16),transparent_50%)]"
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#10b981]">
                {en ? "Systems for local shops" : "Sistemas para talleres locales"}
              </p>
              <h1 className="mt-4 max-w-3xl font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
                {en ? "Jobs paid." : "Trabajos pagados."}
              </h1>
              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-zinc-300 md:text-xl">
                {en
                  ? "When you hire us, this is what you get: the path from a lead hitting your shop to money in the account, with your name on the board."
                  : "Cuando nos contrata, esto es lo que obtiene: el camino desde que un lead llega a su taller hasta el dinero en la cuenta, con su nombre en el tablero."}
              </p>
            </div>
            <div className="min-w-0">
              <BoardProofMock />
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 px-6 py-16 md:py-20" aria-labelledby="path-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="path-heading" className="font-display text-3xl font-black uppercase tracking-tight md:text-4xl">
              {en ? "How the system works" : "Cómo corre el sistema"}
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-400">
              {en
                ? "Four beats. Same story in every trade we touch."
                : "Cuatro pasos. La misma historia en cada oficio."}
            </p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {path.map((p) => (
                <li key={p.n} className="border border-white/10 bg-zinc-950/50 p-5 md:p-6">
                  <p className="font-mono text-sm font-bold text-[#10b981]/80">{p.n}</p>
                  <h3 className="mt-3 text-base font-black uppercase tracking-tight text-foreground">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="px-6 py-16 md:py-20" aria-labelledby="outcomes-heading">
          <div className="mx-auto max-w-6xl">
            <h2 id="outcomes-heading" className="font-display text-3xl font-black uppercase tracking-tight md:text-4xl">
              {en ? "What you walk away with" : "Con qué se va"}
            </h2>
            <p className="mt-3 max-w-2xl text-zinc-400">
              {en
                ? "From the first 15-minute call through a live system under your brand."
                : "Desde la primera llamada de 15 minutos hasta un sistema en vivo con su marca."}
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {outcomes.map((o) => (
                <article key={o.title} className="border border-white/10 bg-zinc-950/40 p-6 md:p-8">
                  <h3 className="text-lg font-black uppercase tracking-tight text-[#10b981]">{o.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">{o.body}</p>
                </article>
              ))}
            </div>

            <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-10 sm:flex-row sm:flex-wrap">
              <Link
                to="/book"
                className="inline-flex min-h-11 items-center justify-center bg-[#10b981] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950 hover:bg-[#0ea672]"
              >
                {en ? "Book a call" : "Agende su llamada"}
              </Link>
              <a
                href={DEMO_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center border border-white/15 px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-200 hover:border-[#10b981]/50"
              >
                {en ? "Try a demo" : "Prueba un demo"}
              </a>
              <Link
                to="/tools"
                className="inline-flex min-h-11 items-center justify-center border border-white/15 px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-200 hover:border-[#10b981]/50"
              >
                {en ? "Run the numbers" : "Haga las cuentas"}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Systems;
