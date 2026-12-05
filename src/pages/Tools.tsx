import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Calculator, CircleDollarSign, Clock3, Timer } from "lucide-react";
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
  responseTimeLeakage,
} from "@/utils/toolsMath";
import {
  detectToolsSlam,
  emptyFieldSlam,
  markSlamFired,
  resetForSlam,
  slamAlreadyFired,
  type SlamCopy,
} from "@/utils/toolsSlam";

const SLAM_WAIT_MS = 3000;

type ToolId = "capacity" | "missed" | "price" | "reply";

function Field({
  id,
  label,
  value,
  onChange,
  onEmptyChange,
  min = 0,
  step = 1,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (n: number) => void;
  onEmptyChange?: (empty: boolean) => void;
  min?: number;
  step?: number;
}) {
  const [text, setText] = useState(() => String(value));

  useEffect(() => {
    setText(String(value));
    onEmptyChange?.(false);
    // Sync when parent resets / autofills. Intentionally omit onEmptyChange.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-zinc-200">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        step={step}
        value={text}
        onChange={(e) => {
          const next = e.target.value;
          setText(next);
          if (next.trim() === "") {
            onEmptyChange?.(true);
            return;
          }
          onEmptyChange?.(false);
          const n = Number(next);
          if (Number.isFinite(n)) onChange(n);
        }}
        className="mt-2 w-full rounded-md border border-white/25 bg-zinc-950 px-4 py-3.5 text-2xl font-semibold tabular-nums text-white outline-none transition-colors focus-visible:border-[#10b981] focus-visible:ring-2 focus-visible:ring-[#10b981]/35 md:text-3xl"
      />
    </div>
  );
}

function BigResult({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-md border border-[#10b981]/45 bg-[#10b981]/[0.1] p-5 md:p-6">
      <p className="text-sm font-semibold text-[#34d399]">{label}</p>
      <p className="mt-2 font-display text-4xl font-black tabular-nums tracking-normal text-white md:text-5xl">
        {value}
      </p>
      {hint ? <p className="mt-3 text-base leading-relaxed text-zinc-200">{hint}</p> : null}
    </div>
  );
}

function SideStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-white/15 bg-zinc-950/80 p-4 md:p-5">
      <p className="text-sm font-semibold text-zinc-200">{label}</p>
      <p className="mt-1.5 font-display text-2xl font-bold tabular-nums text-white md:text-3xl">{value}</p>
    </div>
  );
}

function ToolShell({
  inputsLabel,
  resultsLabel,
  valueLine,
  inputs,
  results,
  bookLabel,
}: {
  inputsLabel: string;
  resultsLabel: string;
  valueLine: string;
  inputs: ReactNode;
  results: ReactNode;
  bookLabel: string;
}) {
  return (
    <div className="overflow-hidden rounded-md border border-white/10 bg-zinc-950/40">
      <p className="border-b border-white/10 bg-[#10b981]/[0.08] px-5 py-4 text-base leading-relaxed text-zinc-100 md:px-6 md:text-lg">
        {valueLine}
      </p>
      <div className="grid gap-0 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="space-y-5 border-b border-white/10 p-5 md:p-7 lg:border-b-0 lg:border-r lg:border-white/10">
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-200">{inputsLabel}</p>
          {inputs}
        </div>
        <div className="space-y-4 bg-gradient-to-br from-[#10b981]/[0.07] to-transparent p-5 md:p-7" aria-live="polite">
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-200">{resultsLabel}</p>
          {results}
          <div className="pt-2">
            <Link
              to="/book"
              className="inline-flex min-h-14 w-full items-center justify-center rounded-md bg-[#10b981] px-6 py-4 text-base font-bold uppercase text-zinc-950 transition-colors hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] sm:w-auto"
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
  const [leadsDay, setLeadsDay] = useState(6);
  const [loseRate, setLoseRate] = useState(25);
  const [replyTicket, setReplyTicket] = useState(450);
  const [slam, setSlam] = useState<SlamCopy | null>(null);
  const [emptyFields, setEmptyFields] = useState<Record<string, boolean>>({});

  const setFieldEmpty = (key: string, empty: boolean) => {
    setEmptyFields((prev) => {
      if (Boolean(prev[key]) === empty) return prev;
      return { ...prev, [key]: empty };
    });
  };

  const hasEmptyField = Object.values(emptyFields).some(Boolean);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const locale = lang === "en" ? "en" : "es";
      const hit = hasEmptyField
        ? emptyFieldSlam(locale)
        : detectToolsSlam(
            {
              missed,
              closeRate,
              ticket,
              people,
              hoursWk,
              workers,
              jobHours,
              pay,
              materials,
              margin,
              leadsDay,
              loseRate,
              replyTicket,
            },
            locale,
          );
      if (!hit || slamAlreadyFired(hit.id)) return;
      markSlamFired(hit.id);
      setSlam(hit);
    }, SLAM_WAIT_MS);
    return () => window.clearTimeout(id);
  }, [
    missed,
    closeRate,
    ticket,
    people,
    hoursWk,
    workers,
    jobHours,
    pay,
    materials,
    margin,
    leadsDay,
    loseRate,
    replyTicket,
    hasEmptyField,
    lang,
  ]);

  const applySlamReset = () => {
    const patch = resetForSlam(slam?.id ?? "empty");
    if (patch.missed != null) setMissed(patch.missed);
    if (patch.closeRate != null) setCloseRate(patch.closeRate);
    if (patch.ticket != null) setTicket(patch.ticket);
    if (patch.people != null) setPeople(patch.people);
    if (patch.hoursWk != null) setHoursWk(patch.hoursWk);
    if (patch.workers != null) setWorkers(patch.workers);
    if (patch.jobHours != null) setJobHours(patch.jobHours);
    if (patch.pay != null) setPay(patch.pay);
    if (patch.materials != null) setMaterials(patch.materials);
    if (patch.margin != null) setMargin(patch.margin);
    if (patch.leadsDay != null) setLeadsDay(patch.leadsDay);
    if (patch.loseRate != null) setLoseRate(patch.loseRate);
    if (patch.replyTicket != null) setReplyTicket(patch.replyTicket);
    setEmptyFields({});
    setSlam(null);
  };

  useEffect(() => {
    if (!slam) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") applySlamReset();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // applySlamReset closes + autofills; rebind when slam identity changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slam]);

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

  const replyLeak = useMemo(
    () => responseTimeLeakage(leadsDay, replyTicket, loseRate),
    [leadsDay, replyTicket, loseRate],
  );

  const bookLabel = en ? "Book a call" : "Agende su llamada";
  const disclaimer = en
    ? "Planning estimates only. Not financial, tax, or legal advice."
    : "Solo estimaciones. No es consejo financiero, fiscal ni legal.";

  const tabs: { id: ToolId; label: string; Icon: typeof Clock3 }[] = en
    ? [
        { id: "missed", label: "Missed jobs", Icon: CircleDollarSign },
        { id: "reply", label: "Slow replies", Icon: Timer },
        { id: "capacity", label: "Capacity back", Icon: Clock3 },
        { id: "price", label: "Job price", Icon: Calculator },
      ]
    : [
        { id: "missed", label: "Trabajos perdidos", Icon: CircleDollarSign },
        { id: "reply", label: "Respuesta lenta", Icon: Timer },
        { id: "capacity", label: "Capacidad", Icon: Clock3 },
        { id: "price", label: "Precio", Icon: Calculator },
      ];

  const shellLabels = {
    inputsLabel: en ? "Your numbers" : "Sus números",
    resultsLabel: en ? "What it means" : "Qué significa",
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOManager
        title={en ? "Owner tools" : "Herramientas para dueños"}
        description={
          en
            ? "Shop apps for trades. Free calculators: capacity back, missed-job cost, and true job pricing."
            : "Apps de taller para negocios locales. Calculadoras: capacidad recuperada, costo de trabajos perdidos y precio real."
        }
      />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <section className="relative overflow-hidden border-b border-white/10 px-6 pb-10 pt-28 md:pb-12 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_0%,rgba(16,185,129,0.12),transparent_45%)]"
            aria-hidden
          />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-[0.12]" aria-hidden>
            <img
              src="/images/collage-source/custom.jpg"
              alt=""
              className="h-full w-full object-cover"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          </div>
          <div className="relative mx-auto max-w-5xl">
            <h1 className="font-display text-5xl font-black uppercase leading-[1.05] tracking-normal md:text-7xl">
              {en ? (
                <>
                  <span className="block">Keep the money</span>
                  <span className="block text-[#10b981]">on the table.</span>
                </>
              ) : (
                <>
                  <span className="block">Mantenga el dinero</span>
                  <span className="block text-[#10b981]">en la mesa.</span>
                </>
              )}
            </h1>
            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-zinc-200">
              {en
                ? "Missed jobs, lost hours, and slow replies are costing you. Run the numbers, then book the fix."
                : "Trabajos perdidos, horas tiradas y respuestas lentas le cuestan. Corra los números y agende el arreglo."}
            </p>
          </div>
        </section>

        <div className="sticky top-14 z-30 border-b border-white/10 bg-background/95 backdrop-blur">
          <div
            className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3 sm:px-6"
            role="tablist"
            aria-label={en ? "Calculators" : "Calculadoras"}
          >
            {tabs.map(({ id, label, Icon }) => {
              const selected = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(id)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] ${
                    selected
                      ? "bg-[#10b981] text-zinc-950"
                      : "border border-white/15 text-zinc-200 hover:border-[#10b981]/40 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 md:py-14">
          {active === "missed" ? (
            <ToolShell
              {...shellLabels}
              bookLabel={bookLabel}
              valueLine={
                en
                  ? "Shows what unanswered online leads are costing you before you sit on the call."
                  : "Muestra cuánto le cuestan los pedidos online sin respuesta antes de la llamada."
              }
              inputs={
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field id="missed" label={en ? "Missed calls / week" : "Llamadas perdidas / semana"} value={missed} onChange={setMissed} onEmptyChange={(e) => setFieldEmpty("missed", e)} />
                  <Field id="close" label={en ? "Close rate %" : "Tasa de cierre %"} value={closeRate} onChange={setCloseRate} onEmptyChange={(e) => setFieldEmpty("close", e)} />
                  <Field id="ticket" label={en ? "Avg ticket $" : "Ticket promedio $"} value={ticket} onChange={setTicket} step={10} onEmptyChange={(e) => setFieldEmpty("ticket", e)} />
                </div>
              }
              results={
                <BigResult
                  label={en ? "Cash left on the table / month" : "Dinero que deja en la mesa / mes"}
                  value={formatMoney(missed$.monthly, lang)}
                  hint={
                    en
                      ? `${formatMoney(missed$.yearly, lang)} a year if nothing changes.`
                      : `${formatMoney(missed$.yearly, lang)} al año si nada cambia.`
                  }
                />
              }
            />
          ) : null}

          {active === "reply" ? (
            <ToolShell
              {...shellLabels}
              bookLabel={bookLabel}
              valueLine={
                en
                  ? "When first reply drifts past a minute, a chunk of leads never book. This sizes that leak."
                  : "Cuando la primera respuesta pasa del minuto, parte de los pedidos no agendan. Esto mide esa fuga."
              }
              inputs={
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <Field id="leadsDay" label={en ? "Leads / day" : "Pedidos / día"} value={leadsDay} onChange={setLeadsDay} min={1} onEmptyChange={(e) => setFieldEmpty("leadsDay", e)} />
                  <Field
                    id="loseRate"
                    label={en ? "% lost if reply is slow" : "% perdido si responde lento"}
                    value={loseRate}
                    onChange={setLoseRate}
                    onEmptyChange={(e) => setFieldEmpty("loseRate", e)}
                  />
                  <Field
                    id="replyTicket"
                    label={en ? "Avg ticket $" : "Ticket promedio $"}
                    value={replyTicket}
                    onChange={setReplyTicket}
                    step={10}
                    onEmptyChange={(e) => setFieldEmpty("replyTicket", e)}
                  />
                </div>
              }
              results={
                <BigResult
                  label={en ? "Leak / month" : "Fuga / mes"}
                  value={formatMoney(replyLeak.monthly, lang)}
                  hint={
                    en
                      ? `${formatMoney(replyLeak.yearly, lang)} a year if first reply keeps dragging.`
                      : `${formatMoney(replyLeak.yearly, lang)} al año si la primera respuesta sigue tardando.`
                  }
                />
              }
            />
          ) : null}

          {active === "capacity" ? (
            <ToolShell
              {...shellLabels}
              bookLabel={bookLabel}
              valueLine={
                en
                  ? "Turns busywork hours into a clear headcount you could put back on jobs."
                  : "Convierte horas de trabajo manual en gente que podría volver a los trabajos."
              }
              inputs={
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id="people" label={en ? "People on the team" : "Personas en el equipo"} value={people} onChange={setPeople} min={1} onEmptyChange={(e) => setFieldEmpty("people", e)} />
                  <Field
                    id="hours"
                    label={en ? "Manual hours / person / week" : "Horas manuales / persona / semana"}
                    value={hoursWk}
                    onChange={setHoursWk}
                    min={0}
                    onEmptyChange={(e) => setFieldEmpty("hours", e)}
                  />
                </div>
              }
              results={
                <BigResult
                  label={en ? "Hours recovered / year" : "Horas recuperadas / año"}
                  value={capacity.hours.toLocaleString(en ? "en-US" : "es-US")}
                  hint={
                    en
                      ? `About ${capacity.workersEq} full-time workers of capacity back.`
                      : `Unos ${capacity.workersEq} trabajadores a tiempo completo.`
                  }
                />
              }
            />
          ) : null}

          {active === "price" ? (
            <ToolShell
              {...shellLabels}
              bookLabel={bookLabel}
              valueLine={
                en
                  ? "Gives you a real charge number so margin is planned, not guessed."
                  : "Le da un precio real para cobrar con margen planeado, no adivinado."
              }
              inputs={
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id="workers" label={en ? "Workers" : "Trabajadores"} value={workers} onChange={setWorkers} min={1} onEmptyChange={(e) => setFieldEmpty("workers", e)} />
                  <Field id="jobHours" label={en ? "Hours on job" : "Horas en el trabajo"} value={jobHours} onChange={setJobHours} min={0.5} step={0.5} onEmptyChange={(e) => setFieldEmpty("jobHours", e)} />
                  <Field id="pay" label={en ? "Loaded pay $/hr" : "Pago cargado $/hr"} value={pay} onChange={setPay} onEmptyChange={(e) => setFieldEmpty("pay", e)} />
                  <Field id="materials" label={en ? "Materials $" : "Materiales $"} value={materials} onChange={setMaterials} onEmptyChange={(e) => setFieldEmpty("materials", e)} />
                  <Field id="overhead" label={en ? "Overhead on job $" : "Gastos fijos del trabajo $"} value={overhead} onChange={setOverhead} onEmptyChange={(e) => setFieldEmpty("overhead", e)} />
                  <Field id="margin" label={en ? "Target margin %" : "Margen meta %"} value={margin} onChange={setMargin} onEmptyChange={(e) => setFieldEmpty("margin", e)} />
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
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <SideStat label={en ? "Total cost" : "Costo total"} value={formatMoney(priced.cost, lang)} />
                    <SideStat label={en ? "Profit" : "Ganancia"} value={formatMoney(priced.profit, lang)} />
                    <SideStat label={en ? "Markup" : "Margen"} value={`${priced.markupPct.toFixed(1)}%`} />
                  </div>
                </>
              }
            />
          ) : null}

          <p className="text-sm text-zinc-300">{disclaimer}</p>
        </div>

        {slam ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tools-slam-title"
            onClick={applySlamReset}
          >
            <div
              className="w-full max-w-md rounded-lg border border-[#10b981]/45 bg-zinc-950 p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 id="tools-slam-title" className="font-display text-2xl font-black uppercase text-white">
                {slam.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">{slam.body}</p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={applySlamReset}
                  className="inline-flex flex-1 items-center justify-center rounded-md bg-[#10b981] px-4 py-3 text-sm font-bold uppercase text-zinc-950"
                >
                  {slam.resetLabel}
                </button>
                <Link
                  to="/book"
                  className="inline-flex flex-1 items-center justify-center rounded-md border border-white/20 px-4 py-3 text-sm font-bold uppercase text-white hover:border-[#10b981]/50"
                  onClick={applySlamReset}
                >
                  {bookLabel}
                </Link>
              </div>
              <button
                type="button"
                onClick={applySlamReset}
                className="mt-3 w-full text-center text-sm text-zinc-500 hover:text-zinc-300"
              >
                {en ? "Close" : "Cerrar"}
              </button>
            </div>
          </div>
        ) : null}
      </main>
      <Footer />
    </div>
  );
};

export default Tools;
