import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Banknote,
  Bell,
  Briefcase,
  Flame,
  Frown,
  Hourglass,
  Smile,
} from "lucide-react";
import { useTranslation } from "@/components/LanguageProvider";

interface HeroProps {
  onContactClick?: () => void;
}

const PAIN_EN = ["Losing jobs?", "Bleeding cash?", "Hours gone?", "Always stressed?"] as const;
const PAIN_ES = ["¿Trabajos perdidos?", "¿Sangrando dinero?", "¿Horas perdidas?", "¿Siempre estresado?"] as const;
const ROTATE_MS = 4200;
const FLIP_AFTER_MS = 1600;

type PairId = "jobs" | "cash" | "hours" | "stress";

const PAIRS: PairId[] = ["jobs", "cash", "hours", "stress"];

function FaceShell({
  tone,
  children,
}: {
  tone: "bad" | "good";
  children: ReactNode;
}) {
  const bad = tone === "bad";
  return (
    <div
      className={`absolute inset-0 overflow-hidden rounded-2xl border ${
        bad
          ? "border-rose-400/35 bg-[#120a0c] shadow-[0_30px_80px_-28px_rgba(244,63,94,0.5)]"
          : "border-[#10b981]/40 bg-[#0a1410] shadow-[0_30px_80px_-28px_rgba(16,185,129,0.55)]"
      }`}
      style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
    >
      <div
        className={`pointer-events-none absolute inset-0 ${
          bad
            ? "bg-[radial-gradient(ellipse_at_30%_20%,rgba(244,63,94,0.28),transparent_55%)]"
            : "bg-[radial-gradient(ellipse_at_70%_15%,rgba(16,185,129,0.28),transparent_55%)]"
        }`}
      />
      <div className="relative flex h-full min-h-[340px] items-center justify-center p-8">
        {children}
      </div>
    </div>
  );
}

/** Losing jobs: card dissolves → phone fills with job pings */
function JobsBefore() {
  return (
    <FaceShell tone="bad">
      <div className="relative">
        <motion.div
          className="rounded-xl border border-rose-300/40 bg-rose-500/15 px-6 py-5"
          animate={{ opacity: [1, 0.35, 0.9], scale: [1, 0.92, 0.88], filter: ["blur(0px)", "blur(2px)", "blur(6px)"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Briefcase className="mx-auto h-14 w-14 text-rose-200" strokeWidth={1.5} />
          <div className="mt-3 h-2 w-24 rounded-full bg-rose-200/40" />
          <div className="mt-2 h-2 w-16 rounded-full bg-rose-200/25" />
        </motion.div>
        <motion.span
          className="absolute -right-2 -top-2 text-3xl font-black text-rose-300"
          animate={{ opacity: [0, 1, 0], scale: [0.6, 1.2, 1.4], y: [0, -8, -18] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          ✦
        </motion.span>
      </div>
    </FaceShell>
  );
}

function JobsAfter() {
  return (
    <FaceShell tone="good">
      <div className="relative flex flex-col items-center">
        <div className="relative rounded-[1.75rem] border border-[#10b981]/45 bg-black/50 px-5 pb-6 pt-4 shadow-inner">
          <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/20" />
          <div className="space-y-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="flex items-center gap-2 rounded-lg border border-[#10b981]/35 bg-[#10b981]/15 px-3 py-2"
                initial={{ opacity: 0, x: 16, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: 0.15 * i, duration: 0.35 }}
              >
                <Bell className="h-4 w-4 text-[#86efac]" />
                <Briefcase className="h-4 w-4 text-[#10b981]" />
                <div className="h-1.5 flex-1 rounded-full bg-[#10b981]/50" />
              </motion.div>
            ))}
          </div>
        </div>
        <motion.span
          className="absolute -right-1 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#10b981] text-xs font-black text-zinc-950"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          3
        </motion.span>
      </div>
    </FaceShell>
  );
}

/** Cash: burning stack → tidy stack */
function CashBefore() {
  return (
    <FaceShell tone="bad">
      <div className="relative">
        <Banknote className="h-24 w-24 text-rose-200/90" strokeWidth={1.25} />
        <motion.div
          className="absolute -top-4 left-1/2 -translate-x-1/2"
          animate={{ y: [-2, -10, -2], opacity: [0.85, 1, 0.7] }}
          transition={{ duration: 0.9, repeat: Infinity }}
        >
          <Flame className="h-12 w-12 text-orange-400" fill="currentColor" />
        </motion.div>
        <motion.div
          className="absolute inset-x-4 bottom-2 h-8 rounded-full bg-orange-500/30 blur-md"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 1.1, repeat: Infinity }}
        />
      </div>
    </FaceShell>
  );
}

function CashAfter() {
  return (
    <FaceShell tone="good">
      <div className="relative flex items-end gap-1">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="rounded-md border border-[#10b981]/40 bg-[#10b981]/20 p-2"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.08 * i, type: "spring", stiffness: 260, damping: 18 }}
            style={{ marginBottom: i * 6 }}
          >
            <Banknote className="h-10 w-10 text-[#86efac]" strokeWidth={1.4} />
          </motion.div>
        ))}
      </div>
    </FaceShell>
  );
}

/** Hours: spilling hourglass → rising progress bar */
const SAND_GRAINS = [
  { x: -6, delay: 0, dur: 1.1 },
  { x: 2, delay: 0.12, dur: 1.25 },
  { x: 10, delay: 0.05, dur: 1.05 },
  { x: -12, delay: 0.22, dur: 1.35 },
  { x: 6, delay: 0.18, dur: 1.15 },
  { x: -2, delay: 0.32, dur: 1.2 },
  { x: 14, delay: 0.28, dur: 1.4 },
  { x: -16, delay: 0.4, dur: 1.1 },
  { x: 0, delay: 0.48, dur: 1.3 },
  { x: 8, delay: 0.55, dur: 1.15 },
] as const;

function HoursBefore() {
  return (
    <FaceShell tone="bad">
      <div className="relative flex h-[220px] w-[160px] flex-col items-center">
        <motion.div
          className="relative z-10"
          animate={{ rotate: [12, 22, 12], y: [0, 3, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Hourglass className="h-28 w-28 text-rose-200" strokeWidth={1.25} />
          {/* draining sand in the glass */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-[42%] h-8 w-1 -translate-x-1/2 rounded-full bg-rose-300/70"
            animate={{ opacity: [0.2, 0.9, 0.2], scaleY: [0.4, 1, 0.5] }}
            transition={{ duration: 0.7, repeat: Infinity }}
          />
        </motion.div>

        {/* spill stream */}
        <div className="absolute left-1/2 top-[58%] h-[120px] w-24 -translate-x-1/2">
          {SAND_GRAINS.map((g, i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-0 h-1.5 w-1.5 rounded-full bg-rose-300/90"
              style={{ marginLeft: g.x }}
              animate={{
                y: [0, 110],
                opacity: [0, 1, 1, 0],
                scale: [0.6, 1, 0.8, 0.4],
              }}
              transition={{
                duration: g.dur,
                delay: g.delay,
                repeat: Infinity,
                ease: "easeIn",
              }}
            />
          ))}
          <motion.div
            className="absolute bottom-0 left-1/2 h-6 w-16 -translate-x-1/2 rounded-full bg-rose-500/35 blur-md"
            animate={{ opacity: [0.3, 0.75, 0.3], scaleX: [0.7, 1.15, 0.8] }}
            transition={{ duration: 1.1, repeat: Infinity }}
          />
        </div>
      </div>
    </FaceShell>
  );
}

function HoursAfter() {
  return (
    <FaceShell tone="good">
      <div className="relative flex h-[220px] items-end gap-5">
        {/* empty glass fades as time gets put back to work */}
        <motion.div
          className="mb-2 self-center"
          initial={{ opacity: 0.55, scale: 1, rotate: 18 }}
          animate={{ opacity: 0.15, scale: 0.85, rotate: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        >
          <Hourglass className="h-16 w-16 text-[#86efac]/50" strokeWidth={1.3} />
        </motion.div>

        <div className="relative flex h-full flex-col items-center justify-end">
          {/* rising vertical progress */}
          <div className="relative h-[200px] w-11 overflow-hidden rounded-full border border-[#10b981]/45 bg-white/5">
            <motion.div
              className="absolute inset-x-0 bottom-0 rounded-full bg-gradient-to-t from-[#059669] via-[#10b981] to-[#6ee7b7]"
              initial={{ height: "8%" }}
              animate={{ height: "88%" }}
              transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* sand coalescing into the bar */}
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={i}
                className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#86efac]"
                initial={{ top: "8%", opacity: 0 }}
                animate={{
                  top: ["8%", `${72 - i * 10}%`],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 0.85,
                  delay: 0.12 * i,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
          <motion.div
            className="mt-3 h-1.5 w-14 rounded-full bg-[#10b981]/55"
            initial={{ scaleX: 0.4, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.4 }}
          />
        </div>
      </div>
    </FaceShell>
  );
}

/** Stress: frown → smile (silhouette heads) */
function StressBefore() {
  return (
    <FaceShell tone="bad">
      <motion.div
        animate={{ y: [0, -3, 0], rotate: [0, -2, 2, 0] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      >
        <Frown className="h-32 w-32 text-rose-200" strokeWidth={1.2} />
      </motion.div>
    </FaceShell>
  );
}

function StressAfter() {
  return (
    <FaceShell tone="good">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
      >
        <Smile className="h-32 w-32 text-[#86efac]" strokeWidth={1.2} />
      </motion.div>
    </FaceShell>
  );
}

function PairFaces({ id, flipped }: { id: PairId; flipped: boolean }) {
  const before =
    id === "jobs" ? (
      <JobsBefore />
    ) : id === "cash" ? (
      <CashBefore />
    ) : id === "hours" ? (
      <HoursBefore />
    ) : (
      <StressBefore />
    );
  const after =
    id === "jobs" ? (
      <JobsAfter />
    ) : id === "cash" ? (
      <CashAfter />
    ) : id === "hours" ? (
      <HoursAfter />
    ) : (
      <StressAfter />
    );

  return (
    <motion.div
      className="relative min-h-[340px] w-full"
      style={{ transformStyle: "preserve-3d" }}
      animate={{ rotateY: flipped ? 180 : 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="absolute inset-0"
        style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
      >
        {before}
      </div>
      <div
        className="absolute inset-0"
        style={{
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
        }}
      >
        {after}
      </div>
    </motion.div>
  );
}

/** Pain-synced flip: before → after imagery only. */
function ShopFlipCard({
  pairIndex,
  reduceMotion,
}: {
  pairIndex: number;
  reduceMotion: boolean;
}) {
  const pair = PAIRS[pairIndex % PAIRS.length];
  const [flipped, setFlipped] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) {
      setFlipped(true);
      return;
    }
    setFlipped(false);
    const id = window.setTimeout(() => setFlipped(true), FLIP_AFTER_MS);
    return () => window.clearTimeout(id);
  }, [pairIndex, reduceMotion]);

  return (
    <div className="relative mx-auto w-full max-w-sm md:mx-0 md:max-w-md md:justify-self-end">
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-[#10b981]/20 blur-3xl md:-inset-12" />
      <div className="relative" style={{ perspective: "1200px" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={pair}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <PairFaces id={pair} flipped={flipped} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const Hero = (_props: HeroProps) => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const pains = en ? PAIN_EN : PAIN_ES;
  const [index, setIndex] = useState(0);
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

  const longestPain = pains.reduce((a, b) => (a.length >= b.length ? a : b), pains[0]);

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
          aria-hidden
        >
          <ShopFlipCard pairIndex={index} reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
