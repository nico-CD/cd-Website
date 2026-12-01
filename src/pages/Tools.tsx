import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useTranslation } from "@/components/LanguageProvider";
import { DEMO_HUB_URL } from "@/data/trades";
import {
  calculateAnnualReclaimedHours,
  calculateEngineeredLeverage,
  formatMoney,
  jobPriceFromMargin,
  missedJobCost,
} from "@/utils/toolsMath";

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
        className="mt-2 w-full border border-white/15 bg-zinc-950 px-3 py-3 font-mono text-base text-foreground outline-none transition-colors focus-visible:border-[#10b981] focus-visible:ring-2 focus-visible:ring-[#10b981]/40"
      />
    </div>
  );
}

function Stat({ label, value, accent = false, hint }: { label: string; value: string; accent?: boolean; hint?: string }) {
  return (
    <div className="border border-white/10 bg-background/80 p-4 md:p-5">
      <p className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-400">{label}</p>
      <p className={`mt-2 font-mono text-3xl font-bold tabular-nums ${accent ? "text-[#10b981]" : "text-foreground"}`}>
        {value}
      </p>
      {hint ? <p className="mt-2 text-xs leading-relaxed text-zinc-500">{hint}</p> : null}
    </div>
  );
}

const Tools = () => {
  const { lang } = useTranslation();
  const en = lang === "en";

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

  const disclaimer = en
    ? "Planning estimates only. Not financial, tax, or legal advice. Results vary by shop. Use your real numbers, then book a call if the figure hits."
    : "Solo estimaciones de planificación. No es consejo financiero, fiscal ni legal. Los resultados varían. Use sus números reales y agende una llamada si el número le pega.";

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
        <section className="relative overflow-hidden border-b border-white/10 px-6 pb-14 pt-28 md:pb-16 md:pt-36">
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
              {en ? "Systems for local shops" : "Sistemas para talleres locales"}
            </p>
            <h1 className="mt-4 font-display text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
              {en ? "See the money on the table." : "Vea el dinero en la mesa."}
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-zinc-300">
              {en
                ? "Three open calculators. No email wall. Run your numbers before the call so you know what a tighter system is worth."
                : "Tres calculadoras abiertas. Sin pedir correo. Haga las cuentas antes de la llamada y sepa cuánto vale un sistema más firme."}
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-5xl space-y-8 px-6 py-12 md:space-y-10 md:py-16">
          <section
            aria-labelledby="tool-capacity"
            className="border border-white/10 bg-zinc-950/40 p-6 md:p-8"
          >
            <h2 id="tool-capacity" className="text-xl font-black uppercase tracking-tight md:text-2xl">
              {en ? "Capacity back" : "Capacidad de vuelta"}
            </h2>
            <p className="mt-2 text-sm text-zinc-400 md:text-base">
              {en
                ? "What this tells you: how much productive time you get back if manual busywork leaves the week, measured as hours and as full-time worker equivalents (hours ÷ 2,000)."
                : "Qué le dice: cuánto tiempo productivo recupera si el trabajo manual sale de la semana, en horas y en equivalentes de trabajador a tiempo completo (horas ÷ 2,000)."}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field id="people" label={en ? "People on the team" : "Personas en el equipo"} value={people} onChange={setPeople} min={1} />
              <Field
                id="hours"
                label={en ? "Manual hours / person / week" : "Horas manuales / persona / semana"}
                value={hoursWk}
                onChange={setHoursWk}
                min={0}
              />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2" aria-live="polite">
              <Stat
                label={en ? "Hours / year recovered" : "Horas / año recuperadas"}
                value={capacity.hours.toLocaleString(en ? "en-US" : "es-US")}
                accent
              />
              <Stat
                label={en ? "Full-time worker equivalent" : "Equivalente a tiempo completo"}
                value={capacity.workersEq}
                accent
                hint={
                  en
                    ? `About ${capacity.workersEq} full-time workers of capacity back, without adding payroll.`
                    : `Unos ${capacity.workersEq} trabajadores a tiempo completo de capacidad, sin sumar nómina.`
                }
              />
            </div>
          </section>

          <section
            aria-labelledby="tool-missed"
            className="border border-white/10 bg-zinc-950/40 p-6 md:p-8"
          >
            <h2 id="tool-missed" className="text-xl font-black uppercase tracking-tight md:text-2xl">
              {en ? "Missed-job cost" : "Costo de trabajos perdidos"}
            </h2>
            <p className="mt-2 text-sm text-zinc-400 md:text-base">
              {en
                ? "What this tells you: missed calls or web leads × close rate × average ticket. Cash that never hit the board."
                : "Qué le dice: llamadas o leads perdidos × tasa de cierre × ticket promedio. Efectivo que nunca llegó al tablero."}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Field id="missed" label={en ? "Missed / week" : "Perdidos / semana"} value={missed} onChange={setMissed} />
              <Field id="close" label={en ? "Close rate %" : "Tasa de cierre %"} value={closeRate} onChange={setCloseRate} />
              <Field id="ticket" label={en ? "Avg ticket $" : "Ticket promedio $"} value={ticket} onChange={setTicket} step={10} />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2" aria-live="polite">
              <Stat label={en ? "Per month" : "Al mes"} value={formatMoney(missed$.monthly, lang)} accent />
              <Stat label={en ? "Per year" : "Al año"} value={formatMoney(missed$.yearly, lang)} accent />
            </div>
          </section>

          <section
            aria-labelledby="tool-price"
            className="border border-white/10 bg-zinc-950/40 p-6 md:p-8"
          >
            <h2 id="tool-price" className="text-xl font-black uppercase tracking-tight md:text-2xl">
              {en ? "True job price" : "Precio real del trabajo"}
            </h2>
            <p className="mt-2 text-sm text-zinc-400 md:text-base">
              {en
                ? "What this tells you: labor + materials + overhead + target margin. Price, profit, and markup stay distinct so you stop guessing."
                : "Qué le dice: mano de obra + materiales + overhead + margen meta. Precio, ganancia y markup quedan claros para dejar de adivinar."}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field id="workers" label={en ? "Workers" : "Trabajadores"} value={workers} onChange={setWorkers} min={1} />
              <Field id="jobHours" label={en ? "Hours on job" : "Horas en el trabajo"} value={jobHours} onChange={setJobHours} min={0.5} step={0.5} />
              <Field id="pay" label={en ? "Loaded pay $/hr" : "Pago cargado $/hr"} value={pay} onChange={setPay} />
              <Field id="materials" label={en ? "Materials $" : "Materiales $"} value={materials} onChange={setMaterials} />
              <Field id="overhead" label={en ? "Overhead on job $" : "Overhead del trabajo $"} value={overhead} onChange={setOverhead} />
              <Field id="margin" label={en ? "Target margin %" : "Margen meta %"} value={margin} onChange={setMargin} />
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
              <Stat label={en ? "Total cost" : "Costo total"} value={formatMoney(priced.cost, lang)} />
              <Stat label={en ? "Price to charge" : "Precio a cobrar"} value={formatMoney(priced.price, lang)} accent />
              <Stat label={en ? "Profit" : "Ganancia"} value={formatMoney(priced.profit, lang)} />
              <Stat label={en ? "Markup on cost" : "Markup sobre costo"} value={`${priced.markupPct.toFixed(1)}%`} />
            </div>
          </section>

          <aside className="border border-[#10b981]/25 bg-[#10b981]/5 p-6 md:p-8">
            <p className="text-sm font-semibold leading-relaxed text-zinc-200 md:text-base">
              {en
                ? "These are planning estimates. Next step: book 15 minutes, or open a live demo and watch a job hit the board."
                : "Estas son estimaciones de planificación. Siguiente paso: agende 15 minutos, o abra un demo en vivo y vea un trabajo llegar al tablero."}
            </p>
            <p className="mt-3 text-xs text-zinc-500">{disclaimer}</p>
          </aside>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-10 sm:flex-row sm:flex-wrap">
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
              to="/systems"
              className="inline-flex min-h-11 items-center justify-center border border-white/15 px-6 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-zinc-200 hover:border-[#10b981]/50"
            >
              {en ? "What you get" : "Qué obtiene"}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Tools;
