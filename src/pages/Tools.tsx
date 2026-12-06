import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Calculator, CircleDollarSign, Clock3, Timer } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOManager from "@/components/SEOManager";
import { useTranslation } from "@/components/LanguageProvider";
import {
  CapacityVisual,
  MissedJobsVisual,
  PriceVisual,
  ReplyLeakVisual,
} from "@/components/tools/ToolsVisuals";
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

/** Empty-field debounce — keep in sync with "five Mississippis" copy. */
const SLAM_WAIT_MS = 5000;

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
        className="mt-1.5 w-full rounded-md border border-white/20 bg-black/50 px-3 py-3 text-xl font-semibold tabular-nums text-white outline-none transition-colors focus-visible:border-[#10b981] focus-visible:bg-black/70 focus-visible:ring-2 focus-visible:ring-[#10b981]/35 sm:mt-2 sm:px-4 sm:py-3.5 sm:text-2xl md:text-3xl"
      />
    </div>
  );
}

function BigResult({
  label,
  value,
  hint,
  visual,
}: {
  label: string;
  value: string;
  hint?: string;
  visual?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-[#10b981]/40 bg-[#04150f]/80 p-4 sm:p-5 md:p-6">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_20%,rgba(16,185,129,0.22),transparent_55%)]"
        aria-hidden
      />
      <div className="relative">
        <p className="text-xs font-semibold text-[#86efac] sm:text-sm">{label}</p>
        {/* Phone: visual + figure share a row. Desktop: visual stacks above the figure. */}
        <div className="mt-2 flex items-center gap-3 sm:mt-3 sm:block">
          {visual ? <div className="shrink-0 sm:mb-1">{visual}</div> : null}
          <motion.p
            key={value}
            initial={{ opacity: 0.4, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="min-w-0 flex-1 font-display text-[2.15rem] font-black leading-none tabular-nums tracking-normal text-white sm:mt-2 sm:text-4xl md:text-5xl"
          >
            {value}
          </motion.p>
        </div>
        {hint ? (
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:mt-3 sm:text-base sm:text-zinc-200">{hint}</p>
        ) : null}
      </div>
    </div>
  );
}

function SideStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l-2 border-[#10b981]/45 pl-3 md:pl-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">{label}</p>
      <p className="mt-1 font-display text-xl font-bold tabular-nums text-white md:text-2xl">{value}</p>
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
    <div className="overflow-hidden rounded-lg border border-white/12 bg-[#07090c]/80 shadow-[0_24px_80px_-40px_rgba(16,185,129,0.45)]">
      <p className="border-b border-white/10 bg-gradient-to-r from-[#10b981]/15 via-[#10b981]/[0.06] to-transparent px-4 py-3 text-sm leading-relaxed text-zinc-100 sm:px-5 sm:py-4 sm:text-base md:px-6 md:text-lg">
        {valueLine}
      </p>
      {/* Mobile: result first (order). Desktop: inputs | results. */}
      <div className="grid gap-0 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="order-2 space-y-4 border-t border-white/10 p-4 sm:space-y-5 sm:p-5 md:p-7 lg:order-1 lg:border-t-0 lg:border-r lg:border-white/10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">{inputsLabel}</p>
          {inputs}
        </div>
        <div
          className="relative order-1 overflow-hidden p-4 sm:p-5 md:p-7 lg:order-2"
          aria-live="polite"
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(16,185,129,0.16),transparent_50%)]"
            aria-hidden
          />
          <div className="relative space-y-3 sm:space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-400">{resultsLabel}</p>
            {results}
            <div className="hidden pt-2 lg:block">
              <Link
                to="/book"
                className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-6 py-4 text-base font-bold uppercase text-zinc-950 shadow-[0_12px_40px_rgba(16,185,129,0.28)] transition-colors hover:bg-[#0ea672] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
              >
                {bookLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Phone sticky CTA — always in thumb reach. */}
      <div className="sticky bottom-0 border-t border-white/10 bg-[#07090c]/95 p-3 backdrop-blur-md lg:hidden">
        <Link
          to="/book"
          className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#10b981] px-6 py-3.5 text-sm font-bold uppercase text-zinc-950 shadow-[0_12px_40px_rgba(16,185,129,0.28)]"
        >
          {bookLabel}
        </Link>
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

  const tabs: { id: ToolId; label: string; short: string; Icon: typeof Clock3 }[] = en
    ? [
        { id: "missed", label: "Missed jobs", short: "Missed", Icon: CircleDollarSign },
        { id: "reply", label: "Slow replies", short: "Replies", Icon: Timer },
        { id: "capacity", label: "Capacity back", short: "Hours", Icon: Clock3 },
        { id: "price", label: "Job price", short: "Price", Icon: Calculator },
      ]
    : [
        { id: "missed", label: "Trabajos perdidos", short: "Perdidos", Icon: CircleDollarSign },
        { id: "reply", label: "Respuesta lenta", short: "Respuesta", Icon: Timer },
        { id: "capacity", label: "Capacidad", short: "Horas", Icon: Clock3 },
        { id: "price", label: "Precio", short: "Precio", Icon: Calculator },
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
      <main id="main" tabIndex={-1} className="bg-[#07090c]">
        <section className="relative overflow-hidden px-4 pb-6 pt-24 sm:px-6 sm:pb-10 sm:pt-28 md:pb-16 md:pt-36">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 55% 70% at 88% 35%, rgba(16,185,129,0.22) 0%, transparent 58%), radial-gradient(ellipse 40% 45% at 8% 70%, rgba(39,52,68,0.55) 0%, transparent 50%), linear-gradient(155deg, #0a0d11 0%, #121820 42%, #0b1016 100%)",
            }}
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              backgroundSize: "256px 256px",
            }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="font-display text-[2.35rem] font-black uppercase leading-[0.95] tracking-normal sm:text-5xl md:text-7xl"
            >
              {en ? (
                <>
                  <span className="block text-white">Keep the money</span>
                  <span className="mt-0.5 block text-[#10b981] sm:mt-1">on the table.</span>
                </>
              ) : (
                <>
                  <span className="block text-white">Mantenga el dinero</span>
                  <span className="mt-0.5 block text-[#10b981] sm:mt-1">en la mesa.</span>
                </>
              )}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-3 max-w-xl text-base font-medium leading-snug text-zinc-300 sm:mt-6 sm:text-lg sm:leading-relaxed"
            >
              {en
                ? "Missed jobs, lost hours, and slow replies are costing you. Run the numbers, then book the fix."
                : "Trabajos perdidos, horas tiradas y respuestas lentas le cuestan. Corra los números y agende el arreglo."}
            </motion.p>
          </div>
        </section>

        <div className="sticky top-14 z-30 border-y border-white/10 bg-[#07090c]/95 backdrop-blur-md">
          <div
            className="mx-auto flex max-w-5xl snap-x snap-mandatory gap-1 overflow-x-auto px-3 py-2 sm:gap-2 sm:px-6 sm:py-2.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label={en ? "Calculators" : "Calculadoras"}
          >
            {tabs.map(({ id, label, short, Icon }) => {
              const selected = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={label}
                  onClick={() => setActive(id)}
                  className={`relative inline-flex min-h-10 shrink-0 snap-start items-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981] sm:min-h-12 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${
                    selected ? "text-zinc-950" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="tools-tab-pill"
                      className="absolute inset-0 rounded-md bg-[#10b981] shadow-[0_8px_28px_rgba(16,185,129,0.35)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <Icon className="relative h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden />
                  <span className="relative sm:hidden">{short}</span>
                  <span className="relative hidden sm:inline">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mx-auto max-w-5xl space-y-6 px-3 pb-24 pt-5 sm:space-y-8 sm:px-6 sm:py-10 md:py-14">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.1),transparent_65%)]"
            aria-hidden
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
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
                      visual={<MissedJobsVisual monthly={missed$.monthly} />}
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
                      visual={<ReplyLeakVisual monthly={replyLeak.monthly} />}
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
                      visual={<CapacityVisual hours={capacity.hours} />}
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
                        visual={<PriceVisual price={priced.price} marginPct={margin} />}
                        hint={
                          en
                            ? `Profit ${formatMoney(priced.profit, lang)} at ${margin}% margin.`
                            : `Ganancia ${formatMoney(priced.profit, lang)} al ${margin}% de margen.`
                        }
                      />
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <SideStat label={en ? "Total cost" : "Costo total"} value={formatMoney(priced.cost, lang)} />
                        <SideStat label={en ? "Profit" : "Ganancia"} value={formatMoney(priced.profit, lang)} />
                        <SideStat label={en ? "Markup" : "Margen"} value={`${priced.markupPct.toFixed(1)}%`} />
                      </div>
                    </>
                  }
                />
              ) : null}
            </motion.div>
          </AnimatePresence>

          <p className="relative text-sm text-zinc-400">{disclaimer}</p>
        </div>

        {slam ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tools-slam-title"
            onClick={applySlamReset}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="relative w-full max-w-md overflow-hidden rounded-lg border border-[#10b981]/50 bg-[#07090c] p-6 shadow-[0_24px_80px_rgba(16,185,129,0.25)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.2),transparent_55%)]"
                aria-hidden
              />
              <div className="relative">
                <h2 id="tools-slam-title" className="font-display text-2xl font-black uppercase text-white">
                  {slam.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-300">{slam.body}</p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={applySlamReset}
                    className="inline-flex w-full items-center justify-center rounded-md bg-[#10b981] px-4 py-3.5 text-sm font-bold uppercase text-zinc-950"
                  >
                    {slam.resetLabel}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </main>
      <Footer />
    </div>
  );
};

export default Tools;
