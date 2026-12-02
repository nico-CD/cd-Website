import { CircleDollarSign, LayoutDashboard, PhoneIncoming, Truck } from "lucide-react";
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
        { n: "01", title: "Lead hits", body: "Form, phone, or after-hours.", Icon: PhoneIncoming },
        { n: "02", title: "On your board", body: "One owner view. Clear next move.", Icon: LayoutDashboard },
        { n: "03", title: "Crew moves", body: "Queued, out, on site, done.", Icon: Truck },
        { n: "04", title: "Shows paid", body: "Cash closes on the same board.", Icon: CircleDollarSign },
      ]
    : [
        { n: "01", title: "Llega el lead", body: "Formulario, teléfono o fuera de horario.", Icon: PhoneIncoming },
        { n: "02", title: "En su tablero", body: "Una vista. Siguiente paso claro.", Icon: LayoutDashboard },
        { n: "03", title: "La cuadrilla", body: "En cola, en ruta, en sitio, listo.", Icon: Truck },
        { n: "04", title: "Se ve pagado", body: "El cobro cierra en el tablero.", Icon: CircleDollarSign },
      ];

  const outcomes = en
    ? [
        { title: "Baseline", body: "Where jobs leak. What to fix first." },
        { title: "Demo with your name", body: "Intake on a board under your shop." },
        { title: "Path to live", body: "Capture, board, paid. Your brand." },
      ]
    : [
        { title: "Baseline", body: "Dónde se pierden trabajos. Qué arreglar." },
        { title: "Demo con su nombre", body: "Captación en un tablero con su taller." },
        { title: "Camino a vivo", body: "Captación, tablero, pagado. Su marca." },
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
              <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-zinc-300 md:text-xl">
                {en
                  ? "Lead hits the shop. Lands on your board. Shows paid. Under your name."
                  : "El lead llega. Cae en su tablero. Se ve pagado. Con su nombre."}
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
              {en ? "Four steps. Same story in every trade." : "Cuatro pasos. La misma historia en cada oficio."}
            </p>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {path.map(({ n, title, body, Icon }) => (
                <li key={n} className="border border-white/10 bg-zinc-950/50 p-5 md:p-6">
                  <div className="flex h-11 w-11 items-center justify-center border border-[#10b981]/35 bg-[#10b981]/10 text-[#10b981]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <p className="mt-4 font-mono text-xs font-bold text-[#10b981]/80">{n}</p>
                  <h3 className="mt-2 text-base font-black uppercase tracking-tight text-foreground">{title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{body}</p>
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
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {outcomes.map((o) => (
                <article key={o.title} className="border border-white/10 bg-zinc-950/40 p-6">
                  <h3 className="text-lg font-black uppercase tracking-tight text-[#10b981]">{o.title}</h3>
                  <p className="mt-2 text-sm text-zinc-400">{o.body}</p>
                </article>
              ))}
            </div>

            <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:gap-6">
              <Link
                to="/book"
                className="inline-flex min-h-11 items-center justify-center bg-[#10b981] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950 hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "Book a call" : "Agende su llamada"}
              </Link>
              <a
                href={DEMO_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "Try a demo" : "Prueba un demo"}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Systems;
