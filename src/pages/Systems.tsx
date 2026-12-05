import { ArrowRight, CircleDollarSign, FileInput, LayoutDashboard, Phone, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useTranslation } from "@/components/LanguageProvider";
import { Link } from "react-router-dom";
import { DEMO_HUB_URL } from "@/data/trades";
import { CALL_COVERS } from "@/data/callCovers";

const Systems = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const pillars = en
    ? [
        {
          title: "Front door",
          body: "Clients book without phone tag. English and Spanish intake that lands as a real job.",
          Icon: FileInput,
        },
        {
          title: "Owner board",
          body: "Every open job in one phone view. Status moves. Cash stays visible.",
          Icon: LayoutDashboard,
        },
        {
          title: "Money trail",
          body: "Quoted, done, paid. You see what is still open before the week gets away.",
          Icon: CircleDollarSign,
        },
      ]
    : [
        {
          title: "Puerta de entrada",
          body: "Los clientes agendan sin el teléfono. Captación en inglés y español que llega como trabajo real.",
          Icon: FileInput,
        },
        {
          title: "Tablero del dueño",
          body: "Cada trabajo abierto en una vista. El estado se mueve. El dinero se ve.",
          Icon: LayoutDashboard,
        },
        {
          title: "Rastro del dinero",
          body: "Cotizado, listo, cobrado. Ve lo que sigue abierto antes de que se escape la semana.",
          Icon: CircleDollarSign,
        },
      ];

  const path = en
    ? [
        { n: "1", title: "Lead hits", body: "Day or night, the shop app catches it.", Icon: FileInput },
        { n: "2", title: "On your board", body: "One view. Clear next move.", Icon: LayoutDashboard },
        { n: "3", title: "Crew moves", body: "Queued, out, on site, done.", Icon: Truck },
        { n: "4", title: "Cash closes", body: "Marked paid on the same board.", Icon: CircleDollarSign },
      ]
    : [
        { n: "1", title: "Llega el pedido", body: "Día o noche, la app lo atrapa.", Icon: FileInput },
        { n: "2", title: "En su tablero", body: "Una vista. Siguiente paso claro.", Icon: LayoutDashboard },
        { n: "3", title: "La cuadrilla", body: "En cola, en ruta, en sitio, listo.", Icon: Truck },
        { n: "4", title: "Se cobra", body: "Marcado pagado en el mismo tablero.", Icon: CircleDollarSign },
      ];

  const deliverables = CALL_COVERS[en ? "en" : "es"];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOManager
        title={en ? "What you get" : "Qué obtiene"}
        description={
          en
            ? "What the shop app is, how money moves, and what you walk away with from a 15-min call."
            : "Qué es la app de taller, cómo se mueve el dinero, y qué se lleva de una llamada de 15 min."
        }
      />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section className="relative overflow-hidden border-b border-white/10 px-6 pb-16 pt-28 md:pb-20 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(16,185,129,0.14),transparent_50%)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#10b981]">
              {en ? "Operator map" : "Mapa del operador"}
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-5xl font-black uppercase leading-[1.05] tracking-normal md:text-7xl">
              <span className="block">{en ? "What you run." : "Lo que usted corre."}</span>
              <span className="block text-[#10b981]">{en ? "What we build." : "Lo que armamos."}</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-medium leading-relaxed text-zinc-200 md:text-xl">
              {en
                ? "Not another brochure page. This is the shop app stack: intake, board, and cash trail under your name."
                : "No es otra página de folleto. Es el stack de la app: captación, tablero y rastro de dinero con su nombre."}
            </p>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {pillars.map(({ title, body, Icon }) => (
                <article
                  key={title}
                  className="rounded-lg border border-white/15 bg-zinc-950/70 p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#10b981]/15 text-[#10b981]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h2 className="mt-5 font-display text-xl font-black uppercase tracking-normal text-white">
                    {title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-zinc-300">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-b border-white/10 bg-zinc-950 px-6 py-16 md:py-20" aria-labelledby="path-heading">
          <div className="relative mx-auto max-w-6xl">
            <h2
              id="path-heading"
              className="font-display text-3xl font-black uppercase leading-snug tracking-normal md:text-5xl"
            >
              {en ? "How money moves" : "Cómo se mueve el dinero"}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
              {en
                ? "Four steps from first contact to paid. Same spine in every trade."
                : "Cuatro pasos del primer contacto al cobro. La misma espina en cada oficio."}
            </p>

            <ol className="mt-12 grid gap-4 md:grid-cols-4 md:gap-0">
              {path.map(({ n, title, body, Icon }, i) => (
                <li
                  key={n}
                  className={`relative border border-white/15 bg-background/90 p-6 ${i === 0 ? "md:border-l" : "md:border-l-0"}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center bg-[#10b981]/15 text-[#10b981]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <span className="font-display text-3xl font-black tracking-normal text-[#10b981]/50">{n}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-black uppercase leading-snug tracking-normal text-foreground">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 md:text-base">{body}</p>
                  {i < path.length - 1 ? (
                    <ArrowRight
                      className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-[#10b981]/70 md:block"
                      aria-hidden
                    />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-white/10 px-6 py-16 md:py-24" aria-labelledby="outcomes-heading">
          <div className="pointer-events-none absolute inset-0 bg-[#10b981]/[0.04]" aria-hidden />
          <div className="relative mx-auto max-w-6xl">
            <div className="flex flex-col gap-4 border-l-4 border-[#10b981] pl-5 md:pl-6">
              <h2
                id="outcomes-heading"
                className="font-display text-3xl font-black uppercase leading-snug tracking-normal md:text-5xl"
              >
                {en ? "What you walk away with" : "Con qué se va"}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-zinc-200 md:text-lg">
                {en
                  ? "Fifteen minutes. Three deliverables. No pitch deck."
                  : "Quince minutos. Tres entregables. Sin presentación de ventas."}
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {deliverables.map((d) => (
                <article
                  key={d.n}
                  className="relative flex min-h-[220px] flex-col justify-between overflow-hidden border border-[#10b981]/35 bg-gradient-to-br from-[#10b981]/15 via-zinc-950 to-zinc-950 px-6 py-8"
                >
                  <span className="font-display text-6xl font-black leading-none tracking-normal text-[#10b981]/70 md:text-7xl">
                    {d.n}
                  </span>
                  <div className="mt-8">
                    <h3 className="text-xl font-black uppercase leading-snug tracking-normal text-foreground md:text-2xl">
                      {d.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-zinc-200 md:text-lg">{d.body}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:gap-6">
              <Link
                to="/book"
                className="inline-flex min-h-14 items-center justify-center gap-2 bg-[#10b981] px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {en ? "Book a call" : "Agende su llamada"}
              </Link>
              <a
                href={DEMO_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center px-2 text-base font-semibold text-zinc-100 underline-offset-4 hover:text-[#10b981] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "Try a demo" : "Pruebe un demo"}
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
