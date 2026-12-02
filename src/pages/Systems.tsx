import { ArrowRight, CircleDollarSign, FileInput, LayoutDashboard, Truck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { BoardProofMock } from "@/components/BoardProofMock";
import { useTranslation } from "@/components/LanguageProvider";
import { Link } from "react-router-dom";
import { DEMO_HUB_URL } from "@/data/trades";

function BullRushLayer() {
  const bulls = Array.from({ length: 10 }, (_, i) => i);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(16,185,129,0.12),transparent_55%)]" />
      <div className="absolute top-[12%] left-0 opacity-[0.14]">
        <div className="bull-rush-track">
          {[0, 1].map((copy) => (
            <div key={`a-${copy}`} className="flex gap-10 pr-10">
              {bulls.map((i) => (
                <img
                  key={`${copy}-${i}`}
                  src="/bull_PNGs/vect.bull.svg"
                  alt=""
                  className="h-24 w-24 shrink-0 object-contain md:h-32 md:w-32"
                  style={{
                    transform: `translateY(${(i % 3) * 10 - 10}px) scaleX(-1)`,
                    opacity: 0.55 + (i % 4) * 0.1,
                  }}
                  decoding="async"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-[8%] left-0 opacity-[0.1]">
        <div className="bull-rush-track bull-rush-track--slow">
          {[0, 1].map((copy) => (
            <div key={`b-${copy}`} className="flex gap-14 pr-14">
              {bulls.map((i) => (
                <img
                  key={`${copy}-${i}`}
                  src="/bull_PNGs/vect.bull.svg"
                  alt=""
                  className="h-16 w-16 shrink-0 object-contain md:h-24 md:w-24"
                  style={{
                    transform: `translateY(${(i % 2) * 14 - 6}px) scaleX(-1)`,
                    opacity: 0.45 + (i % 3) * 0.12,
                  }}
                  decoding="async"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-transparent to-zinc-950/70" />
    </div>
  );
}

const Systems = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

  const path = en
    ? [
        { n: "01", title: "Lead hits", body: "Day or night, your system is on.", Icon: FileInput },
        { n: "02", title: "On your board", body: "One owner view. Clear next move.", Icon: LayoutDashboard },
        { n: "03", title: "Crew moves", body: "Queued, out, on site, done.", Icon: Truck },
        { n: "04", title: "Shows paid", body: "Cash closes on the same board.", Icon: CircleDollarSign },
      ]
    : [
        { n: "01", title: "Llega el lead", body: "Día o noche, su sistema está encendido.", Icon: FileInput },
        { n: "02", title: "En su tablero", body: "Una vista. Siguiente paso claro.", Icon: LayoutDashboard },
        { n: "03", title: "La cuadrilla", body: "En cola, en ruta, en sitio, listo.", Icon: Truck },
        { n: "04", title: "Se ve pagado", body: "El cobro cierra en el tablero.", Icon: CircleDollarSign },
      ];

  const deliverables = en
    ? [
        {
          n: "01",
          title: "A clear baseline",
          body: "Where jobs leak. What to fix first.",
        },
        {
          n: "02",
          title: "Demo under your name",
          body: "Clicked live. Your shop on the board.",
        },
        {
          n: "03",
          title: "A path to go live",
          body: "What ships. What you run. In order.",
        },
      ]
    : [
        {
          n: "01",
          title: "Línea base clara",
          body: "Dónde se pierden trabajos. Qué arreglar primero.",
        },
        {
          n: "02",
          title: "Demo con su nombre",
          body: "Clic en vivo. Su taller en el tablero.",
        },
        {
          n: "03",
          title: "Camino a vivo",
          body: "Qué se entrega. Qué corre usted. En orden.",
        },
      ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOManager
        title={en ? "Systems we build" : "Sistemas que construimos"}
        description={
          en
            ? "Your business. One system. Online intake to owner board to paid. Money made. Time saved."
            : "Su negocio. Una sistema. Captación online al tablero al cobro. Dinero ganado. Tiempo ahorrado."
        }
      />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section className="relative overflow-hidden border-b border-white/10 px-6 pb-16 pt-28 md:pb-20 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(16,185,129,0.14),transparent_50%)]"
            aria-hidden
          />
          <div className="pointer-events-none absolute -right-10 top-24 opacity-[0.07]" aria-hidden>
            <img src="/bull_PNGs/vect.bull.svg" alt="" className="h-80 w-80 object-contain" decoding="async" />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
            <div>
              <h1 className="max-w-3xl font-display text-5xl font-black uppercase leading-[1.05] tracking-normal md:text-7xl">
                <span className="block">{en ? "Your business." : "Su negocio."}</span>
                <span className="block text-[#10b981]">{en ? "One system." : "Una sistema."}</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg font-medium leading-relaxed text-zinc-300 md:text-xl">
                {en
                  ? "Leads land here. Job status updated. Invoice gets paid."
                  : "Aquí caen los leads. El estado del trabajo se actualiza. La factura se cobra."}
              </p>
            </div>
            <div className="min-w-0">
              <BoardProofMock />
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-b border-white/10 bg-zinc-950 px-6 py-16 md:py-20" aria-labelledby="path-heading">
          <BullRushLayer />
          <div className="relative mx-auto max-w-6xl">
            <h2
              id="path-heading"
              className="font-display text-3xl font-black uppercase leading-snug tracking-normal md:text-5xl"
            >
              {en ? "How a job moves" : "Cómo se mueve un trabajo"}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
              {en
                ? "Four steps from first contact to cash. Same story in every trade."
                : "Cuatro pasos del primer contacto al cobro. La misma historia en cada oficio."}
            </p>

            <ol className="mt-12 grid gap-4 md:grid-cols-4 md:gap-0">
              {path.map(({ n, title, body, Icon }, i) => (
                <li
                  key={n}
                  className={`relative border border-white/10 bg-background/85 p-6 backdrop-blur-sm md:border-l-0 ${
                    i === 0 ? "md:border-l" : ""
                  }`}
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
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 md:text-base">{body}</p>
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
          <div className="pointer-events-none absolute -left-20 top-10 opacity-[0.08]" aria-hidden>
            <img src="/bull_PNGs/vect.bull.svg" alt="" className="h-[28rem] w-[28rem] object-contain" decoding="async" />
          </div>
          <div className="relative mx-auto max-w-6xl">
            <div className="flex flex-col gap-4 border-l-4 border-[#10b981] pl-5 md:pl-6">
              <h2
                id="outcomes-heading"
                className="font-display text-3xl font-black uppercase leading-snug tracking-normal md:text-5xl"
              >
                {en ? "What the call covers" : "Qué cubre la llamada"}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
                {en ? "Three things. No pitch deck." : "Tres cosas. Sin pitch deck."}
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
                    <p className="mt-3 text-base leading-relaxed text-zinc-300 md:text-lg">{d.body}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:gap-6">
              <Link
                to="/book"
                className="inline-flex min-h-14 items-center justify-center bg-[#10b981] px-8 py-4 text-sm font-black uppercase tracking-[0.18em] text-zinc-950 hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "Book a call" : "Agende su llamada"}
              </Link>
              <a
                href={DEMO_HUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 items-center px-2 text-base font-semibold text-zinc-200 underline-offset-4 hover:text-[#10b981] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {en ? "Try a demo first" : "Pruebe un demo primero"}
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
