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
      <label htmlFor={id} className="block text-[10px] font-black uppercase tracking-widest text-zinc-400">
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
        className="mt-2 w-full rounded-md border border-white/15 bg-zinc-950 px-3 py-2.5 font-mono text-foreground outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
      />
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
    return { hours, ftu: calculateEngineeredLeverage(hours) };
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
    ? "Planning estimates only. Not financial, tax, or legal advice. Use your real numbers."
    : "Solo estimaciones de planificación. No es consejo financiero, fiscal ni legal. Use sus números reales.";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOManager
        title={en ? "Owner tools" : "Herramientas para dueños"}
        description={
          en
            ? "Free calculators for shop owners: capacity ROI, missed-job cost, and true job pricing."
            : "Calculadoras gratis para dueños: ROI de capacidad, costo de trabajos perdidos y precio real del trabajo."
        }
      />
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 pb-24 pt-28 md:pt-32">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#10b981]">
          {en ? "Owner tools" : "Herramientas"}
        </p>
        <h1 className="mt-3 font-display text-4xl font-black uppercase tracking-tight md:text-5xl">
          {en ? "Run the numbers." : "Haga las cuentas."}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-zinc-300">
          {en
            ? "Open calculators. No email wall. Bookmark them if the dollar figure hits."
            : "Calculadoras abiertas. Sin pedir correo. Guárdelas si el número le pega."}
        </p>

        <div className="mt-14 space-y-16">
          <section aria-labelledby="tool-capacity" className="border border-white/10 p-6 md:p-8">
            <h2 id="tool-capacity" className="text-xl font-black uppercase md:text-2xl">
              {en ? "Capacity ROI" : "ROI de capacidad"}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              {en
                ? "How much productive capacity you get back if manual work leaves the week."
                : "Cuánta capacidad productiva recupera si el trabajo manual sale de la semana."}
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
            <div className="mt-6 grid gap-4 sm:grid-cols-2" aria-live="polite">
              <div className="bg-zinc-950/60 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                  {en ? "Hours / year recovered" : "Horas / año recuperadas"}
                </p>
                <p className="mt-1 font-mono text-3xl font-bold text-[#10b981]">
                  {capacity.hours.toLocaleString(en ? "en-US" : "es-US")}
                </p>
              </div>
              <div className="bg-zinc-950/60 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">
                  {en ? "FTU equivalent" : "Equivalente FTU"}
                </p>
                <p className="mt-1 font-mono text-3xl font-bold text-[#10b981]">{capacity.ftu}</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="tool-missed" className="border border-white/10 p-6 md:p-8">
            <h2 id="tool-missed" className="text-xl font-black uppercase md:text-2xl">
              {en ? "Missed-job cost" : "Costo de trabajos perdidos"}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              {en
                ? "Missed calls or web leads × close rate × average ticket. Money left on the table."
                : "Llamadas o leads perdidos × tasa de cierre × ticket promedio. Dinero dejado en la mesa."}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Field id="missed" label={en ? "Missed / week" : "Perdidos / semana"} value={missed} onChange={setMissed} />
              <Field id="close" label={en ? "Close rate %" : "Tasa de cierre %"} value={closeRate} onChange={setCloseRate} />
              <Field id="ticket" label={en ? "Avg ticket $" : "Ticket promedio $"} value={ticket} onChange={setTicket} step={10} />
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3" aria-live="polite">
              <div className="bg-zinc-950/60 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{en ? "Per month" : "Al mes"}</p>
                <p className="mt-1 font-mono text-3xl font-bold text-[#10b981]">{formatMoney(missed$.monthly, lang)}</p>
              </div>
              <div className="bg-zinc-950/60 p-4 sm:col-span-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{en ? "Per year" : "Al año"}</p>
                <p className="mt-1 font-mono text-3xl font-bold text-[#10b981]">{formatMoney(missed$.yearly, lang)}</p>
              </div>
            </div>
          </section>

          <section aria-labelledby="tool-price" className="border border-white/10 p-6 md:p-8">
            <h2 id="tool-price" className="text-xl font-black uppercase md:text-2xl">
              {en ? "True job price" : "Precio real del trabajo"}
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              {en
                ? "Labor + materials + overhead + target margin. Shows price, profit, and markup so margin and markup stay distinct."
                : "Mano de obra + materiales + overhead + margen meta. Muestra precio, ganancia y markup para no confundir margen con markup."}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field id="workers" label={en ? "Workers" : "Trabajadores"} value={workers} onChange={setWorkers} min={1} />
              <Field id="jobHours" label={en ? "Hours on job" : "Horas en el trabajo"} value={jobHours} onChange={setJobHours} min={0.5} step={0.5} />
              <Field id="pay" label={en ? "Loaded pay $/hr" : "Pago cargado $/hr"} value={pay} onChange={setPay} />
              <Field id="materials" label={en ? "Materials $" : "Materiales $"} value={materials} onChange={setMaterials} />
              <Field id="overhead" label={en ? "Overhead on job $" : "Overhead del trabajo $"} value={overhead} onChange={setOverhead} />
              <Field id="margin" label={en ? "Target margin %" : "Margen meta %"} value={margin} onChange={setMargin} />
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
              <div className="bg-zinc-950/60 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{en ? "Total cost" : "Costo total"}</p>
                <p className="mt-1 font-mono text-2xl font-bold">{formatMoney(priced.cost, lang)}</p>
              </div>
              <div className="bg-zinc-950/60 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{en ? "Price to charge" : "Precio a cobrar"}</p>
                <p className="mt-1 font-mono text-2xl font-bold text-[#10b981]">{formatMoney(priced.price, lang)}</p>
              </div>
              <div className="bg-zinc-950/60 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{en ? "Profit" : "Ganancia"}</p>
                <p className="mt-1 font-mono text-2xl font-bold">{formatMoney(priced.profit, lang)}</p>
              </div>
              <div className="bg-zinc-950/60 p-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-zinc-500">{en ? "Markup on cost" : "Markup sobre costo"}</p>
                <p className="mt-1 font-mono text-2xl font-bold">{priced.markupPct.toFixed(1)}%</p>
              </div>
            </div>
          </section>
        </div>

        <p className="mt-10 text-xs text-zinc-500">{disclaimer}</p>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-10 sm:flex-row">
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
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-6 py-3.5 text-sm font-semibold uppercase text-zinc-200 hover:border-[#10b981]/50"
          >
            {en ? "Try a demo" : "Prueba un demo"}
          </a>
          <Link
            to="/systems"
            className="inline-flex items-center justify-center rounded-md border border-white/15 px-6 py-3.5 text-sm font-semibold uppercase text-zinc-200 hover:border-[#10b981]/50"
          >
            {en ? "What we build" : "Qué construimos"}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Tools;
