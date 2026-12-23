import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useTranslation } from "@/components/LanguageProvider";

const STEP_MS = 4400;

function RequestNotice({ en, reduceMotion }: { en: boolean; reduceMotion: boolean }) {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="flex h-full w-[min(100%,280px)] flex-col rounded-[2.1rem] border border-white/15 bg-[#0b1016] px-3.5 pb-5 pt-3 shadow-[0_24px_50px_-28px_rgba(0,0,0,0.95)]">
        <div className="mx-auto h-1.5 w-16 rounded-full bg-white/15" />
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="my-auto rounded-[1.25rem] border border-white/12 bg-[#182129] px-3 py-3.5"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#10b981]">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-950" />
            </span>
            <p className="text-[1.05rem] font-semibold leading-tight text-white">
              {en ? "New job request" : "Nuevo pedido"}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function JobBoard({ en, reduceMotion }: { en: boolean; reduceMotion: boolean }) {
  const jobs = en
    ? [
        { place: "Oak Street", amount: "$380", live: true },
        { place: "Maple Ave", amount: "$160", live: false },
        { place: "Pine Road", amount: "$95", live: false },
      ]
    : [
        { place: "Calle Oak", amount: "$380", live: true },
        { place: "Av. Maple", amount: "$160", live: false },
        { place: "Camino Pine", amount: "$95", live: false },
      ];

  return (
    <div className="flex h-full flex-col justify-center gap-2.5">
      {jobs.map((job, index) => (
        <motion.div
          key={job.place}
          initial={reduceMotion ? false : { opacity: 0, y: job.live ? -18 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.06, ease: [0.16, 1, 0.3, 1] }}
          className={`flex items-center justify-between gap-3 rounded-2xl px-5 py-5 ${
            job.live
              ? "border border-[#10b981]/50 bg-[#10b981]/14"
              : "border border-white/12 bg-[#12181f]"
          }`}
        >
          <p className="truncate text-lg font-semibold text-white">{job.place}</p>
          <div className="flex items-center gap-3">
            {job.live ? <span className="h-3 w-3 rounded-full bg-[#10b981] shadow-[0_0_14px_rgba(16,185,129,0.85)]" /> : null}
            <span className={`text-base font-semibold tabular-nums ${job.live ? "text-white" : "text-zinc-200"}`}>
              {job.amount}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function JobPaid({ en, reduceMotion }: { en: boolean; reduceMotion: boolean }) {
  return (
    <div className="flex h-full items-center justify-center">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex w-full flex-col items-center"
      >
        <motion.span
          initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35, delay: reduceMotion ? 0 : 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-[#10b981] text-zinc-950"
        >
          <Check className="h-12 w-12" strokeWidth={2.6} aria-hidden />
        </motion.span>
        <p className="mt-6 text-xl font-semibold text-white">{en ? "Oak Street" : "Calle Oak"}</p>
        <p className="mt-1 text-5xl font-semibold tabular-nums text-[#10b981]">$380</p>
      </motion.div>
    </div>
  );
}

export function HeroFlow() {
  const { lang } = useTranslation();
  const en = lang === "en";
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion || paused) return;
    const id = window.setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  return (
    <div
      className="mx-auto w-full max-w-[420px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => {
        window.requestAnimationFrame(() => {
          const root = document.activeElement;
          if (!root || !(root instanceof HTMLElement) || !root.closest("[data-hero-flow]")) setPaused(false);
        });
      }}
      data-hero-flow=""
    >
      <div className="relative h-[320px] sm:h-[380px]" aria-live="polite" aria-atomic="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={step}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, transition: { duration: 0 } }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            {step === 0 ? <RequestNotice en={en} reduceMotion={reduceMotion} /> : null}
            {step === 1 ? <JobBoard en={en} reduceMotion={reduceMotion} /> : null}
            {step === 2 ? <JobPaid en={en} reduceMotion={reduceMotion} /> : null}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-2 flex items-center justify-center gap-2" role="tablist" aria-label={en ? "Shop flow" : "Flujo del taller"}>
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={step === index}
            aria-label={
              en
                ? ["New job request", "Job on the board", "Job paid"][index]
                : ["Nuevo pedido", "Trabajo en el tablero", "Trabajo cobrado"][index]
            }
            onClick={() => setStep(index)}
            className={`h-2.5 rounded-full transition-all ${
              step === index ? "w-7 bg-[#10b981]" : "w-2.5 bg-white/25 hover:bg-white/45"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
