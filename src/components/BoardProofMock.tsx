import { useEffect, useState } from "react";
import { useTranslation } from "@/components/LanguageProvider";

const STEPS_EN = ["Queued", "Out", "On site", "Paid"] as const;
const STEPS_ES = ["En cola", "En ruta", "En sitio", "Pagado"] as const;

const JOBS_EN = [
  { id: "A-104", label: "After-hours HVAC call", amount: "$420" },
  { id: "A-105", label: "Dumpster drop, 20 yd", amount: "$380" },
  { id: "A-106", label: "Leak triage, unit 4B", amount: "$265" },
] as const;

const JOBS_ES = [
  { id: "A-104", label: "Llamada HVAC fuera de horario", amount: "$420" },
  { id: "A-105", label: "Contenedor 20 yd", amount: "$380" },
  { id: "A-106", label: "Fuga, unidad 4B", amount: "$265" },
] as const;

const STEP_MS = 2200;

type Props = {
  compact?: boolean;
  className?: string;
};

/** Light owner-board mock for Systems / Offer proof. */
export function BoardProofMock({ compact = false, className = "" }: Props) {
  const { lang } = useTranslation();
  const en = lang === "en";
  const steps = en ? STEPS_EN : STEPS_ES;
  const jobs = en ? JOBS_EN : JOBS_ES;
  const [step, setStep] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setStep(steps.length - 1);
      return;
    }
    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % steps.length);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion, steps.length]);

  const paid = step === steps.length - 1;
  const progressPct = ((step + 1) / steps.length) * 100;

  return (
    <aside
      className={`w-full min-w-0 border border-white/15 bg-zinc-950/90 text-left shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] backdrop-blur ${compact ? "p-4" : "p-5 md:p-6"} ${className}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
      aria-label={en ? "Sample owner board" : "Tablero de dueño de muestra"}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#10b981]">
            {en ? "Sample owner board" : "Tablero de dueño"}
          </p>
          <p className={`mt-1 font-display font-black uppercase tracking-tight text-foreground ${compact ? "text-lg" : "text-xl md:text-2xl"}`}>
            {en ? "Today's jobs" : "Trabajos de hoy"}
          </p>
        </div>
        <span
          className={`shrink-0 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] ${
            paid ? "bg-[#10b981]/15 text-[#10b981]" : "bg-white/5 text-zinc-300"
          }`}
        >
          {steps[step]}
        </span>
      </div>

      <div className="mt-4 h-1 overflow-hidden bg-white/10" aria-hidden>
        <div
          className="h-full bg-[#10b981] transition-[width] duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>
      <ol className="mt-2 grid grid-cols-4 gap-1 text-center" aria-hidden>
        {steps.map((s, i) => (
          <li
            key={s}
            className={`text-[9px] font-bold uppercase tracking-wider ${
              i <= step ? "text-[#10b981]" : "text-zinc-600"
            }`}
          >
            {s}
          </li>
        ))}
      </ol>

      <ul className={`mt-4 space-y-2 ${compact ? "" : "md:space-y-2.5"}`}>
        {jobs.map((job, i) => {
          const done = i < step || paid;
          const active = i === Math.min(step, jobs.length - 1) && !paid;
          return (
            <li
              key={job.id}
              className={`flex min-w-0 items-center gap-3 border px-3 py-2.5 ${
                active
                  ? "border-[#10b981]/45 bg-[#10b981]/10"
                  : "border-white/10 bg-background/60"
              }`}
            >
              <span className="shrink-0 font-mono text-[11px] text-zinc-500">{job.id}</span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-zinc-200">
                {job.label}
              </span>
              <span className="shrink-0 text-right">
                <span className="block font-mono text-sm font-semibold text-foreground">
                  {job.amount}
                </span>
                <span
                  className={`text-[10px] font-black uppercase tracking-wider ${
                    done ? "text-[#10b981]" : active ? "text-zinc-300" : "text-zinc-600"
                  }`}
                >
                  {done ? steps[steps.length - 1] : active ? steps[step] : steps[0]}
                </span>
              </span>
            </li>
          );
        })}
      </ul>

      {!compact ? (
        <p className="mt-4 border-t border-white/10 pt-3 text-xs text-zinc-500">
          {paid
            ? en
              ? "On the board. Moved. Paid. Under your shop name."
              : "En el tablero. Avanzó. Pagado. Con el nombre de su taller."
            : en
              ? "Lead hits the board. Status moves. Money shows paid."
              : "El lead llega al tablero. El estado avanza. El dinero se ve pagado."}
        </p>
      ) : null}
    </aside>
  );
}
