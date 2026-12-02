import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Calculator, CircleDollarSign, Clock3, Target } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useTranslation } from "@/components/LanguageProvider";
import {
  calculateAnnualReclaimedHours,
  calculateEngineeredLeverage,
  formatMoney,
  jobPriceFromMargin,
  missedJobCost,
} from "@/utils/toolsMath";

type ToolId = "capacity" | "missed" | "price";

function Field({
  id,
  label,
  value,
  onChange,
  min = 0,
  step = 1,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  step?: number;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[11px] font-black uppercase tracking-[0.2em] text-zinc-400">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        step={step}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full border border-white/15 bg-zinc-950 px-3 py-3.5 font-mono text-lg text-foreground outline-none transition-colors focus-visible:border-[#10b981] focus-visible:ring-2 focus-visible:ring-[#10b981]/40"
      />
    </div>
  );
}

function BigResult({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="border border-[#10b981]/40 bg-[#10b981]/10 p-5 md:p-6">
      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#10b981]">{label}</p>
      <p className="mt-3 font-mono text-4xl font-bold tabular-nums tracking-tight text-[#10b981] md:text-5xl">
        {value}
      </p>
      {hint ? <p className="mt-3 text-sm leading-relaxed text-zinc-300">{hint}</p> : null}
    </div>
  );
}

function SideStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-white/10 bg-zinc-950/70 p-4">
      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-zinc-500">{label}</p>
      <p className="mt-1.5 font-mono text-xl font-bold tabular-nums text-foreground">{value}</p>
    </div>
  );
}

function ToolShell({
  ask,
  askLabel,
  inputsLabel,
  resultsLabel,
  inputs,
  results,
  bookLabel,
}: {
  ask: string;
  askLabel: string;
  inputsLabel: string;
  resultsLabel: string;
  inputs: ReactNode;
  results: ReactNode;
  bookLabel: string;
}) {
  return (
    <div className="overflow-hidden border border-[#10b981]/30 bg-zinc-950/80">
      <div className="border-b border-[#10b981]/20 bg-[#10b981]/[0.08] px-5 py-4 md:px-6">
        <p className="flex items-start gap-2 text-sm font-medium text-zinc-200 md:text-base">
          <Target className="mt-0.5 h-4 w-4 shrink-0 text-[#10b981]" aria-hidden />
          <span>
            <span className="font-black uppercase tracking-wide text-[#10b981]">
              {askLabel}{" "}
            </span>
            {ask}
          </span>
        </p>
      </div>
      <div className="grid gap-0 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="space-y-4 border-b border-white/10 p-5 md:p-6 lg:border-b-0 lg:border-r">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500">{inputsLabel}</p>
          {inputs}
        </div>
        <div className="space-y-3 bg-gradient-to-br from-[#10b981]/[0.07] to-transparent p-5 md:p-6" aria-live="polite">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500">{resultsLabel}</p>
          {results}
          <div className="pt-2">
            <Link
              to="/book"
              className="inline-flex min-h-11 items-center justify-center bg-[#10b981] px-5 py-3 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950 hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
            >
              {bookLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const Tools = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const [active, setActive] = useState<ToolId>("missed");

  const [people, setPeople] = useState(4);
  const [hoursWk, setHoursWk] = useState(12);
  const [missed, setMissed] = useState(8);
  const [closeRate, setCloseRate] = useState(35);
  const [ticket, setTicket] = useState(450);
  const [workers, setWorkers] = useState(2);
  const [jobHours, setJobHours] = useState(4);
  const [pay, setPay] = useState(35);
  const [materials, setMaterials] = useState(150);
  const [overhead, setOverhead] = useState(75);
  const [margin, setMargin] = useState(20);

  const capacity = useMemo(() => {
    const hours = calculateAnnualReclaimedHours(people, hoursWk);
    const workersEq = calculateEngineeredLeverage(hours);
    return { hours, workersEq };
  }, [people, hoursWk]);

  const missed$ = useMemo(
    () => missedJobCost(missed, closeRate, ticket),
    [missed, closeRate, ticket],
  );

  const priced = useMemo(
    () =>
      jobPriceFromMargin({
        workers,
        hours: jobHours,
        hourlyPay: pay,
        materials,
        overhead,
        marginPct: margin,
      }),
    [workers, jobHours, pay, materials, overhead, margin],
  );

  const bookLabel = en ? "Bring this to the call" : "Llévelo a la llamada";
  const disclaimer = en
    ? "Planning estimates only. Not financial, tax, or legal advice."
    : "Solo estimaciones. No es consejo financiero, fiscal ni legal.";

  const tabs: { id: ToolId; label: string; Icon: typeof Clock3 }[] = en
    ? [
        { id: "missed", label: "Missed jobs", Icon: CircleDollarSign },
        { id: "capacity", label: "Capacity back", Icon: Clock3 },
        { id: "price", label: "Job price", Icon: Calculator },
      ]
    : [
        { id: "missed", label: "Trabajos perdidos", Icon: CircleDollarSign },
        { id: "capacity", label: "Capacidad", Icon: Clock3 },
        { id: "price", label: "Precio", Icon: Calculator },
      ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOManager
        title={en ? "Owner tools" : "Herramientas para dueños"}
        description={
          en
            ? "Systems for local shops. Free calculators: capacity back, missed-job cost, and true job pricing."
            : "Sistemas para talleres locales. Calculadoras: capacidad recuperada, costo de trabajos perdidos y precio real."
        }
      />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section className="relative overflow-hidden border-b border-white/10 px-6 pb-10 pt-28 md:pb-12 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.2]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='24' height='24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M 24 0 L 0 0 0 24' fill='none' stroke='%2310b981' stroke-width='0.6' stroke-opacity='0.45'/%3E%3C/svg%3E")`,
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(16,185,129,0.14),transparent_45%)]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-5xl">
            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#10b981]">
              {en ? "Owner tools" : "Herramientas de dueño"}
            </p>
            <h1 className="mt-4 font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
              {en ? "See the money on the table." : "Vea el dinero en la mesa."}
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-zinc-300">
              {en
                ? "Pick a calculator. Change a number. Read the result. Bring it to the call."
                : "Elija una calculadora. Cambie un número. Lea el resultado. Llévelo a la llamada."}
            </p>
          </div>
        </section>

        <div className="sticky top-14 z-30 border-b border-white/10 bg-background/95 backdrop-blur">
          <div className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 py-3 sm:px-6" role="tablist" aria-label={en ? "Calculators" : "Calculadoras"}>
            {tabs.map(({ id, label, Icon }) => {
              const selected = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(id)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] ${
                    selected
                      ? "bg-[#10b981] text-zinc-950"
                      : "border border-white/10 text-zinc-300 hover:border-[#10b981]/40 hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto max-w-5xl space-y-8 px-6 py-10 md:py-14">
          {active === "missed" ? (
            <ToolShell
              askLabel={en ? "Answers:" : "Responde:"}
              inputsLabel={en ? "Your numbers" : "Sus números"}
              resultsLabel={en ? "What it means" : "Qué significa"}
              ask={
                en
                  ? "How much cash missed leads cost you every month."
                  : "Cuánto le cuestan al mes los leads que no se contestan."
              }
              bookLabel={bookLabel}
              inputs={
                <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  <Field id="missed" label={en ? "Missed / week" : "Perdidos / semana"} value={missed} onChange={setMissed} />
                  <Field id="close" label={en ? "Close rate %" : "Tasa de cierre %"} value={closeRate} onChange={setCloseRate} />
                  <Field id="ticket" label={en ? "Avg ticket $" : "Ticket promedio $"} value={ticket} onChange={setTicket} step={10} />
                </div>
              }
              results={
                <>
                  <BigResult
                    label={en ? "Cash left on the table / month" : "Dinero en la mesa / mes"}
                    value={formatMoney(missed$.monthly, lang)}
                    hint={
                      en
                        ? `${formatMoney(missed$.yearly, lang)} a year if nothing changes.`
                        : `${formatMoney(missed$.yearly, lang)} al año si nada cambia.`
                    }
                  />
                </>
              }
            />
          ) : null}

          {active === "capacity" ? (
            <ToolShell
              askLabel={en ? "Answers:" : "Responde:"}
              inputsLabel={en ? "Your numbers" : "Sus números"}
              resultsLabel={en ? "What it means" : "Qué significa"}
              ask={
                en
                  ? "How much crew time you get back when busywork leaves the week."
                  : "Cuánto tiempo de cuadrilla recupera si el trabajo manual sale de la semana."
              }
              bookLabel={bookLabel}
              inputs={
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <Field id="people" label={en ? "People on the team" : "Personas en el equipo"} value={people} onChange={setPeople} min={1} />
                  <Field
                    id="hours"
                    label={en ? "Manual hours / person / week" : "Horas manuales / persona / semana"}
                    value={hoursWk}
                    onChange={setHoursWk}
                    min={0}
                  />
                </div>
              }
              results={
                <>
                  <BigResult
                    label={en ? "Hours recovered / year" : "Horas recuperadas / año"}
                    value={capacity.hours.toLocaleString(en ? "en-US" : "es-US")}
                    hint={
                      en
                        ? `About ${capacity.workersEq} full-time workers of capacity back.`
                        : `Unos ${capacity.workersEq} trabajadores a tiempo completo.`
                    }
                  />
                  <SideStat
                    label={en ? "Full-time equivalent" : "Equivalente a tiempo completo"}
                    value={capacity.workersEq}
                  />
                </>
              }
            />
          ) : null}

          {active === "price" ? (
            <ToolShell
              askLabel={en ? "Answers:" : "Responde:"}
              inputsLabel={en ? "Your numbers" : "Sus números"}
              resultsLabel={en ? "What it means" : "Qué significa"}
              ask={
                en
                  ? "What to charge so labor, materials, overhead, and margin all fit."
                  : "Qué cobrar para que mano de obra, materiales, overhead y margen quepan."
              }
              bookLabel={bookLabel}
              inputs={
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="workers" label={en ? "Workers" : "Trabajadores"} value={workers} onChange={setWorkers} min={1} />
                  <Field id="jobHours" label={en ? "Hours on job" : "Horas en el trabajo"} value={jobHours} onChange={setJobHours} min={0.5} step={0.5} />
                  <Field id="pay" label={en ? "Loaded pay $/hr" : "Pago cargado $/hr"} value={pay} onChange={setPay} />
                  <Field id="materials" label={en ? "Materials $" : "Materiales $"} value={materials} onChange={setMaterials} />
                  <Field id="overhead" label={en ? "Overhead on job $" : "Overhead del trabajo $"} value={overhead} onChange={setOverhead} />
                  <Field id="margin" label={en ? "Target margin %" : "Margen meta %"} value={margin} onChange={setMargin} />
                </div>
              }
              results={
                <>
                  <BigResult
                    label={en ? "Price to charge" : "Precio a cobrar"}
                    value={formatMoney(priced.price, lang)}
                    hint={
                      en
                        ? `Profit ${formatMoney(priced.profit, lang)} at ${margin}% margin.`
                        : `Ganancia ${formatMoney(priced.profit, lang)} al ${margin}% de margen.`
                    }
                  />
                  <div className="grid gap-3 sm:grid-cols-3">
                    <SideStat label={en ? "Total cost" : "Costo total"} value={formatMoney(priced.cost, lang)} />
                    <SideStat label={en ? "Profit" : "Ganancia"} value={formatMoney(priced.profit, lang)} />
                    <SideStat label={en ? "Markup" : "Markup"} value={`${priced.markupPct.toFixed(1)}%`} />
                  </div>
                </>
              }
            />
          ) : null}

          <p className="text-xs text-zinc-500">{disclaimer}</p>

          <div className="flex flex-col gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:gap-6">
            <Link
              to="/book"
              className="inline-flex min-h-11 items-center justify-center bg-[#10b981] px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-950 hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
            <Link
              to="/systems"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-zinc-300 underline-offset-4 hover:text-[#10b981] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
            >
              {en ? "See the system" : "Vea el sistema"}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Tools;
