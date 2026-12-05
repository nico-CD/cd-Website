import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "@/components/LanguageProvider";

interface HeroProps {
  onContactClick?: () => void;
}

const PAIN_EN = ["Losing jobs?", "Bleeding cash?", "Hours gone?", "Always stressed?"] as const;
const PAIN_ES = ["¿Trabajos perdidos?", "¿Sangrando dinero?", "¿Horas perdidas?", "¿Siempre estresado?"] as const;
const ROTATE_MS = 3500;

const METRICS_EN = [
  { key: "paid", label: "Paid today", value: 2480, tone: "text-[#10b981]", prefix: "$" },
  { key: "open", label: "Open on the board", value: 1860, tone: "text-amber-300", prefix: "$" },
  { key: "lost", label: "Lost to slow reply", value: 940, tone: "text-rose-300", prefix: "$" },
] as const;

const METRICS_ES = [
  { key: "paid", label: "Cobrado hoy", value: 2480, tone: "text-[#10b981]", prefix: "$" },
  { key: "open", label: "Abierto en el tablero", value: 1860, tone: "text-amber-300", prefix: "$" },
  { key: "lost", label: "Perdido por respuesta lenta", value: 940, tone: "text-rose-300", prefix: "$" },
] as const;

function useCountUp(target: number, active: boolean, reduceMotion: boolean) {
  const [n, setN] = useState(reduceMotion || !active ? target : 0);
  useEffect(() => {
    if (reduceMotion || !active) {
      setN(target);
      return;
    }
    setN(0);
    const start = performance.now();
    const dur = 900;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active, reduceMotion]);
  return n;
}

const MetricRow = ({
  label,
  value,
  tone,
  prefix,
  active,
  reduceMotion,
}: {
  label: string;
  value: number;
  tone: string;
  prefix: string;
  active: boolean;
  reduceMotion: boolean;
}) => {
  const n = useCountUp(value, active, reduceMotion);
  return (
    <li
      className={`rounded-lg border px-3.5 py-3.5 transition-all duration-500 ${
        active
          ? "border-[#10b981]/55 bg-[#10b981]/10 shadow-[0_0_28px_-8px_rgba(16,185,129,0.6)]"
          : "border-white/10 bg-white/[0.03]"
      }`}
    >
      <div className="flex items-end justify-between gap-3">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-zinc-300">{label}</span>
        <span className={`font-mono text-2xl font-black tabular-nums ${tone}`}>
          {prefix}
          {n.toLocaleString()}
        </span>
      </div>
    </li>
  );
};

const Hero = (_props: HeroProps) => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const pains = en ? PAIN_EN : PAIN_ES;
  const metrics = en ? METRICS_EN : METRICS_ES;
  const [index, setIndex] = useState(0);
  const [activeMetric, setActiveMetric] = useState(0);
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
      setIndex(0);
      return;
    }
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % pains.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion, pains.length]);

  useEffect(() => {
    if (reduceMotion) {
      setActiveMetric(0);
      return;
    }
    const id = window.setInterval(() => {
      setActiveMetric((prev) => (prev + 1) % metrics.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [reduceMotion, metrics.length]);

  const longestPain = pains.reduce((a, b) => (a.length >= b.length ? a : b), pains[0]);
  const recovered = metrics[0].value;
  const leaked = metrics[2].value;

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#07090c] md:min-h-[92vh]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 85% 45%, rgba(16,185,129,0.22) 0%, transparent 58%), radial-gradient(ellipse 40% 45% at 8% 70%, rgba(39,52,68,0.55) 0%, transparent 50%), linear-gradient(155deg, #0a0d11 0%, #121820 42%, #0b1016 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 pb-14 pt-24 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-12 md:pb-16 md:pt-28 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <h1 className="w-full font-display uppercase leading-[0.95] hyphens-none [overflow-wrap:normal] [word-break:normal]">
            <span
              className={`relative block font-black tracking-normal text-white ${
                en
                  ? "text-[clamp(1.85rem,6.5vw,4.25rem)] sm:text-5xl lg:text-6xl xl:text-7xl"
                  : "text-[clamp(1.55rem,5.5vw,3.1rem)] sm:text-4xl lg:text-5xl"
              }`}
              aria-live="polite"
            >
              <span className="invisible block" aria-hidden>
                {longestPain}
              </span>
              {reduceMotion ? (
                <span className="absolute inset-x-0 top-0 block">{pains[0]}</span>
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={pains[index]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="absolute inset-x-0 top-0 block"
                  >
                    {pains[index]}
                  </motion.span>
                </AnimatePresence>
              )}
            </span>
            <span
              className={`mt-3 block font-black tracking-normal text-[#10b981] ${
                en
                  ? "text-[clamp(1.55rem,5.8vw,3.25rem)] sm:text-4xl lg:text-5xl xl:text-6xl"
                  : "text-[clamp(1.4rem,5vw,2.6rem)] sm:text-3xl lg:text-4xl xl:text-5xl"
              }`}
            >
              {en ? "We got your back." : "Aquí estamos."}
            </span>
          </h1>

          <p
            className={`mt-7 max-w-xl font-medium leading-snug text-zinc-200 md:mt-8 ${
              en ? "text-lg md:text-xl" : "text-base md:text-lg"
            }`}
          >
            {en
              ? "We build the shop apps for trades. Your clients book without the phone tag and you run the work from one job board."
              : "Armamos las apps de taller para oficios. Sus clientes agendan sin el teléfono y usted corre el trabajo desde un tablero."}
          </p>

          <div className="mt-8 flex w-full max-w-md flex-col items-stretch gap-4 sm:max-w-none sm:flex-row sm:items-center">
            <Link
              to="/book"
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-lg font-bold uppercase text-zinc-950 shadow-[0_12px_40px_rgba(16,185,129,0.28)] transition-colors hover:bg-[#0ea672]"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
            <a
              href="#engines"
              className="inline-flex min-h-11 items-center justify-center text-sm font-bold uppercase tracking-[0.16em] text-zinc-400 transition-colors hover:text-[#10b981] sm:justify-start"
            >
              {en ? "Try a demo" : "Pruebe un demo"}
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="relative mx-auto w-full max-w-sm md:mx-0 md:max-w-md md:justify-self-end"
          aria-hidden
        >
          <div className="pointer-events-none absolute -inset-8 rounded-full bg-[#10b981]/20 blur-3xl md:-inset-12" />
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0c1118]/95 shadow-[0_30px_80px_-28px_rgba(16,185,129,0.55)] backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                {en ? "Cash on the board" : "Dinero en el tablero"}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#10b981]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10b981]" />
                {en ? "Today" : "Hoy"}
              </span>
            </div>

            <div className="border-b border-white/10 px-4 py-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-500">
                {en ? "Net kept vs leaked" : "Neto vs perdido"}
              </p>
              <p className="mt-1 font-display text-4xl font-black tabular-nums text-white md:text-5xl">
                ${(recovered - leaked).toLocaleString()}
              </p>
              <p className="mt-1 text-sm font-medium text-zinc-400">
                {en ? "What stays in the till when the board runs the shop." : "Lo que queda en caja cuando el tablero corre el taller."}
              </p>
            </div>

            <ul className="space-y-2.5 p-4">
              {metrics.map((m, i) => (
                <MetricRow
                  key={m.key}
                  label={m.label}
                  value={m.value}
                  tone={m.tone}
                  prefix={m.prefix}
                  active={reduceMotion ? i === 0 : activeMetric === i}
                  reduceMotion={reduceMotion}
                />
              ))}
            </ul>

            <div className="border-t border-white/10 px-4 py-3">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-500">
                {en ? "Slow replies empty the pocket." : "Las respuestas lentas vacían el bolsillo."}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
