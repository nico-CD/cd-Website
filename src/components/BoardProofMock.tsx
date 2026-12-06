import { useEffect, useState } from "react";
import { useTranslation } from "@/components/LanguageProvider";

const STEPS_EN = ["Queued", "Out", "On site", "Paid"] as const;
const STEPS_ES = ["En cola", "En ruta", "En sitio", "Pagado"] as const;

const JOB_EN = {
  label: "After-hours request",
  amount: "$420",
  kind: "Job",
} as const;

const JOB_ES = {
  label: "Solicitud fuera de horario",
  amount: "$420",
  kind: "Trabajo",
} as const;

const STEP_MS = 2000;

type Props = {
  compact?: boolean;
  className?: string;
};

/**
 * Owner-board proof: one job, one status that advances to Paid.
 * Money stays visible the whole time. Trade-agnostic.
 */
export function BoardProofMock({ compact = false, className = "" }: Props) {
  const { lang } = useTranslation();
  const en = lang === "en";
  const steps = en ? STEPS_EN : STEPS_ES;
  const job = en ? JOB_EN : JOB_ES;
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
      aria-label={en ? "Owner board sample" : "Muestra de tablero de dueño"}
    >
      <div className="flex items-start justify-between gap-3">
        <p
          className={`font-display font-black uppercase tracking-normal text-foreground ${
            compact ? "text-lg" : "text-xl md:text-2xl"
          }`}
        >
          {en ? "Owner board" : "Tablero del dueño"}
        </p>
        <span
          className={`shrink-0 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] ${
            paid ? "bg-[#10b981]/15 text-[#10b981]" : "bg-white/5 text-zinc-300"
          }`}
        >
          {steps[step]}
        </span>
      </div>

      <p className="mt-2 text-xs font-medium text-zinc-500">
        {en
          ? "Job secured. Status updated. Cash stays visible."
          : "Trabajo asegurado. Estado actualizado. El dinero se ve."}
      </p>

      <div
        className={`mt-5 border px-4 py-4 transition-colors duration-500 ${
          paid
            ? "border-[#10b981]/50 bg-[#10b981]/10"
            : "border-[#10b981]/35 bg-[#10b981]/[0.07]"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#10b981]">
              {job.kind}
            </p>
            <p className={`mt-1.5 font-medium leading-snug text-zinc-100 ${compact ? "text-sm" : "text-base"}`}>
              {job.label}
            </p>
          </div>
          <p className={`shrink-0 font-mono font-bold text-white ${compact ? "text-lg" : "text-xl"}`}>
            {job.amount}
          </p>
        </div>

        <div className="mt-5" aria-hidden>
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#10b981] transition-[width] duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <ol className="mt-3 grid grid-cols-4 gap-1">
            {steps.map((s, i) => {
              const done = i < step;
              const active = i === step;
              return (
                <li key={s} className="flex flex-col items-center gap-1.5 text-center">
                  <span
                    className={`h-2 w-2 rounded-full transition-colors duration-500 ${
                      active
                        ? "bg-[#10b981] shadow-[0_0_10px_rgba(16,185,129,0.9)]"
                        : done
                          ? "bg-[#10b981]/70"
                          : "bg-white/15"
                    }`}
                  />
                  <span
                    className={`text-[9px] font-bold uppercase tracking-wider transition-colors duration-500 ${
                      active ? "text-[#10b981]" : done ? "text-[#10b981]/70" : "text-zinc-600"
                    }`}
                  >
                    {s}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {paid ? (
        <p className="mt-4 text-xs font-semibold leading-relaxed text-[#10b981]">
          {en ? "Quoted. Done. Paid." : "Cotizado. Listo. Cobrado."}
        </p>
      ) : null}
    </aside>
  );
}
