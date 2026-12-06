import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Flame } from "lucide-react";
import { useTranslation } from "@/components/LanguageProvider";

/** Illustrated bill — used in cash before/after metaphors. */
function CashBill({
  className = "",
  tone = "good",
}: {
  className?: string;
  tone?: "good" | "bad";
}) {
  const uid = useId().replace(/:/g, "");
  const fillId = `billFill-${uid}`;
  const good = tone === "good";
  const ink = good ? "#ecfdf5" : "#ffe4e6";
  const inkSoft = good ? "rgba(236,253,245,0.45)" : "rgba(255,228,230,0.4)";
  const edge = good ? "#064e3b" : "#881337";
  return (
    <svg viewBox="0 0 160 78" className={className} aria-hidden>
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="1" y2="1">
          {good ? (
            <>
              <stop offset="0%" stopColor="#059669" />
              <stop offset="45%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#6ee7b7" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#9f1239" />
              <stop offset="50%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#fb7185" />
            </>
          )}
        </linearGradient>
      </defs>
      {/* thickness / stack edge */}
      <rect x="4" y="8" width="152" height="66" rx="8" fill={edge} opacity="0.9" />
      {/* face */}
      <rect x="0" y="0" width="152" height="66" rx="8" fill={`url(#${fillId})`} />
      <rect
        x="6"
        y="6"
        width="140"
        height="54"
        rx="5"
        fill="none"
        stroke={inkSoft}
        strokeWidth="1.5"
      />
      {/* corner marks */}
      <text x="14" y="22" fill={ink} fontSize="11" fontWeight="800" fontFamily="ui-sans-serif, system-ui">
        $
      </text>
      <text
        x="138"
        y="56"
        fill={ink}
        fontSize="11"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui"
        textAnchor="end"
      >
        $
      </text>
      {/* seal */}
      <circle cx="76" cy="33" r="14" fill="none" stroke={ink} strokeWidth="1.4" opacity="0.85" />
      <circle cx="76" cy="33" r="8" fill="none" stroke={inkSoft} strokeWidth="1" />
      <text
        x="76"
        y="37"
        fill={ink}
        fontSize="12"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui"
        textAnchor="middle"
      >
        $
      </text>
      {/* fine lines */}
      <path d="M18 48h40M102 18h34" stroke={inkSoft} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Stressed face — brows pinched, tense mouth, sweat. */
function FaceStressed({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const skinId = `stressSkin-${uid}`;
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <defs>
        <radialGradient id={skinId} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#fecdd3" />
          <stop offset="70%" stopColor="#fda4af" />
          <stop offset="100%" stopColor="#e11d48" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="48" fill={`url(#${skinId})`} />
      <circle cx="60" cy="60" r="48" fill="none" stroke="#ffe4e6" strokeWidth="2.5" opacity="0.55" />
      {/* furrowed brows */}
      <path
        d="M28 44c8-10 18-8 24-2M92 44c-8-10-18-8-24-2"
        fill="none"
        stroke="#881337"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* tense eyes */}
      <path d="M34 58c6 5 14 5 20 0" fill="none" stroke="#881337" strokeWidth="3" strokeLinecap="round" />
      <path d="M66 58c6 5 14 5 20 0" fill="none" stroke="#881337" strokeWidth="3" strokeLinecap="round" />
      {/* frown */}
      <path
        d="M42 88c6-10 30-10 36 0"
        fill="none"
        stroke="#881337"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      {/* sweat */}
      <path d="M96 38c0 8-6 12-6 12s-6-4-6-12a6 6 0 1 1 12 0z" fill="#67e8f9" opacity="0.9" />
    </svg>
  );
}

/** Calm face — soft eyes, easy smile. */
function FaceCalm({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const skinId = `calmSkin-${uid}`;
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden>
      <defs>
        <radialGradient id={skinId} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="65%" stopColor="#6ee7b7" />
          <stop offset="100%" stopColor="#10b981" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="48" fill={`url(#${skinId})`} />
      <circle cx="60" cy="60" r="48" fill="none" stroke="#ecfdf5" strokeWidth="2.5" opacity="0.5" />
      {/* soft cheeks */}
      <circle cx="34" cy="70" r="8" fill="#34d399" opacity="0.35" />
      <circle cx="86" cy="70" r="8" fill="#34d399" opacity="0.35" />
      {/* easy eyes */}
      <path d="M32 56c6-7 16-7 22 0" fill="none" stroke="#064e3b" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M66 56c6-7 16-7 22 0" fill="none" stroke="#064e3b" strokeWidth="3.2" strokeLinecap="round" />
      {/* smile */}
      <path
        d="M38 72c8 16 36 16 44 0"
        fill="none"
        stroke="#064e3b"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Job lead card — missed vs caught. */
function JobLeadCard({
  className = "",
  tone = "good",
  label = "HVAC",
  amount = "$420",
}: {
  className?: string;
  tone?: "good" | "bad";
  label?: string;
  amount?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const fillId = `jobCard-${uid}`;
  const good = tone === "good";
  const ink = good ? "#ecfdf5" : "#ffe4e6";
  const muted = good ? "rgba(236,253,245,0.5)" : "rgba(255,228,230,0.45)";
  const accent = good ? "#6ee7b7" : "#fb7185";
  return (
    <svg viewBox="0 0 200 88" className={className} aria-hidden>
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="1" y2="1">
          {good ? (
            <>
              <stop offset="0%" stopColor="#064e3b" />
              <stop offset="55%" stopColor="#047857" />
              <stop offset="100%" stopColor="#10b981" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#4c0519" />
              <stop offset="55%" stopColor="#9f1239" />
              <stop offset="100%" stopColor="#e11d48" />
            </>
          )}
        </linearGradient>
      </defs>
      <rect x="2" y="6" width="196" height="80" rx="12" fill={good ? "#022c22" : "#4c0519"} opacity="0.85" />
      <rect x="0" y="0" width="196" height="80" rx="12" fill={`url(#${fillId})`} />
      <rect x="8" y="8" width="180" height="64" rx="8" fill="none" stroke={muted} strokeWidth="1.4" />
      {/* briefcase glyph */}
      <rect x="18" y="28" width="22" height="18" rx="3" fill="none" stroke={ink} strokeWidth="2" />
      <path d="M24 28v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3" fill="none" stroke={ink} strokeWidth="2" />
      <path d="M18 36h22" stroke={ink} strokeWidth="1.5" />
      {/* copy lines */}
      <text x="52" y="32" fill={ink} fontSize="13" fontWeight="800" fontFamily="ui-sans-serif, system-ui">
        {label}
      </text>
      <rect x="52" y="40" width="72" height="5" rx="2.5" fill={muted} />
      <rect x="52" y="50" width="48" height="4" rx="2" fill={muted} opacity="0.7" />
      {/* amount chip */}
      <rect x="136" y="28" width="48" height="24" rx="7" fill={accent} opacity="0.25" />
      <text
        x="160"
        y="44"
        fill={ink}
        fontSize="12"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui"
        textAnchor="middle"
      >
        {amount}
      </text>
    </svg>
  );
}

/** Illustrated hourglass with sand level 0–1. */
function HourglassArt({
  className = "",
  tone = "bad",
  sandTop = 0.55,
  sandBottom = 0.25,
}: {
  className?: string;
  tone?: "good" | "bad";
  sandTop?: number;
  sandBottom?: number;
}) {
  const uid = useId().replace(/:/g, "");
  const glassId = `glass-${uid}`;
  const sandId = `sand-${uid}`;
  const good = tone === "good";
  const frame = good ? "#064e3b" : "#881337";
  const glassStroke = good ? "#a7f3d0" : "#fecdd3";
  const sand = good ? "#34d399" : "#fb7185";
  const topH = Math.max(2, 28 * sandTop);
  const botH = Math.max(2, 28 * sandBottom);
  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden>
      <defs>
        <linearGradient id={glassId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={good ? "#ecfdf5" : "#fff1f2"} stopOpacity="0.2" />
          <stop offset="100%" stopColor={good ? "#10b981" : "#e11d48"} stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={sandId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sand} />
          <stop offset="100%" stopColor={good ? "#059669" : "#9f1239"} />
        </linearGradient>
        <clipPath id={`topBulb-${uid}`}>
          <path d="M22 22h56l-22 36H44L22 22z" />
        </clipPath>
        <clipPath id={`botBulb-${uid}`}>
          <path d="M44 82h12l22 36H22L44 82z" />
        </clipPath>
      </defs>
      {/* caps */}
      <rect x="16" y="10" width="68" height="12" rx="3" fill={frame} />
      <rect x="16" y="118" width="68" height="12" rx="3" fill={frame} />
      {/* pillars */}
      <rect x="18" y="20" width="6" height="100" rx="2" fill={frame} opacity="0.85" />
      <rect x="76" y="20" width="6" height="100" rx="2" fill={frame} opacity="0.85" />
      {/* glass outline */}
      <path
        d="M24 22h52l-22 38 22 38H24l22-38-22-38z"
        fill={`url(#${glassId})`}
        stroke={glassStroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* sand top */}
      <g clipPath={`url(#topBulb-${uid})`}>
        <rect x="22" y={58 - topH} width="56" height={topH} fill={`url(#${sandId})`} />
      </g>
      {/* sand bottom */}
      <g clipPath={`url(#botBulb-${uid})`}>
        <rect x="22" y={118 - botH} width="56" height={botH} fill={`url(#${sandId})`} />
      </g>
      {/* neck stream hint */}
      <rect x="48" y="58" width="4" height="24" rx="1" fill={sand} opacity="0.55" />
    </svg>
  );
}

/** Grow font until the longest sample fills the container width (single line). */
function useFitWidth(
  samples: readonly string[],
  deps: unknown[] = [],
): { ref: RefObject<HTMLElement | null>; px: number } {
  const ref = useRef<HTMLElement | null>(null);
  const [px, setPx] = useState(40);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const fit = () => {
      const width = el.clientWidth;
      if (width < 40) return;

      const { fontFamily, fontWeight, letterSpacing, textTransform } = getComputedStyle(el);
      const transform = textTransform === "uppercase" ? (s: string) => s.toUpperCase() : (s: string) => s;
      const space = letterSpacing === "normal" ? 0 : Number.parseFloat(letterSpacing) || 0;

      let lo = 18;
      let hi = Math.min(200, width * 0.58);
      for (let i = 0; i < 24; i++) {
        const mid = (lo + hi) / 2;
        ctx.font = `${fontWeight} ${mid}px ${fontFamily}`;
        let max = 0;
        for (const raw of samples) {
          const text = transform(raw);
          const measured = ctx.measureText(text).width + Math.max(0, text.length - 1) * space;
          if (measured > max) max = measured;
        }
        if (max <= width * 0.995) lo = mid;
        else hi = mid;
      }
      setPx(Math.floor(lo * 10) / 10);
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    // Fonts may load after first paint — re-fit once ready.
    document.fonts?.ready?.then(fit).catch(() => {});
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- samples + explicit deps drive refits
  }, [samples.join("\0"), ...deps]);

  return { ref, px };
}

interface HeroProps {
  onContactClick?: () => void;
}

const PAIN_EN = ["Losing jobs?", "Bleeding cash?", "Hours gone?", "Always stressed?"] as const;
const PAIN_ES = ["¿Trabajos perdidos?", "¿Sangrando dinero?", "¿Horas perdidas?", "¿Siempre estresado?"] as const;
const ROTATE_MS = 7200;
const RELIEF_AFTER_MS = 3200;

type PairId = "jobs" | "cash" | "hours" | "stress";
type Tone = "bad" | "good";

const PAIRS: PairId[] = ["jobs", "cash", "hours", "stress"];

/** Soft atmospheric bloom behind free-floating figures — no card, no border.
 *  Position with a static wrapper; animate only the inner node so Framer
 *  transforms never clobber centering (that was shoving the glow down-right).
 */
function Atmosphere({ tone }: { tone: Tone }) {
  const bad = tone === "bad";
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden>
      <motion.div
        className={`h-[280px] w-[280px] rounded-full blur-3xl md:h-[340px] md:w-[340px] ${
          bad ? "bg-rose-500/40" : "bg-[#10b981]/28"
        }`}
        animate={{ opacity: [0.55, 0.95, 0.65], scale: [0.94, 1.05, 0.98] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={`absolute h-20 w-20 rounded-full blur-2xl ${
          bad ? "bg-rose-400/35" : "bg-[#34d399]/25"
        }`}
        animate={{ opacity: [0.35, 0.7, 0.4], scale: [0.9, 1.12, 0.95] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function Stage({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <div className="relative flex min-h-[300px] w-full items-center justify-center sm:min-h-[340px]">
      <Atmosphere tone={tone} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/** Losing jobs: lead slips away → jobs land on the board */
function JobsBefore() {
  return (
    <Stage tone="bad">
      <div className="relative">
        <motion.div
          animate={{
            opacity: [1, 0.55, 0.25, 0.08],
            x: [0, -10, 18, 42],
            y: [0, 4, -6, -18],
            rotate: [0, -4, 6, 12],
            filter: ["blur(0px)", "blur(1px)", "blur(5px)", "blur(10px)"],
            scale: [1, 0.97, 0.9, 0.82],
          }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <JobLeadCard
            tone="bad"
            label="LEAD"
            amount="???"
            className="h-28 w-[220px] drop-shadow-[0_14px_30px_rgba(225,29,72,0.35)] sm:h-32 sm:w-[240px]"
          />
        </motion.div>
        {["✕", "✕", "✕"].map((mark, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl font-black text-rose-300"
            style={{ right: -4 + i * 16, top: -6 + i * 4 }}
            animate={{ opacity: [0, 1, 0], scale: [0.6, 1.2, 1.35], y: [0, -12, -28] }}
            transition={{ duration: 1.6, delay: i * 0.35, repeat: Infinity }}
          >
            {mark}
          </motion.span>
        ))}
      </div>
    </Stage>
  );
}

const CAUGHT_JOBS = [
  { label: "HVAC", amount: "$420" },
  { label: "Waste", amount: "$380" },
  { label: "GC", amount: "$1.2k" },
] as const;

function JobsAfter() {
  return (
    <Stage tone="good">
      <div className="relative flex w-[240px] flex-col items-stretch gap-2.5 sm:w-[260px]">
        {CAUGHT_JOBS.map((job, i) => (
          <motion.div
            key={job.label}
            style={{ zIndex: CAUGHT_JOBS.length - i }}
            animate={{
              opacity: [0, 1, 1, 1, 0],
              y: [-32, 0, 0, 0, 10],
              x: [40, 0, 0, 0, -4],
              scale: [0.88, 1.03, 1, 1, 0.96],
            }}
            transition={{
              duration: 4.4,
              delay: i * 0.65,
              repeat: Infinity,
              times: [0, 0.14, 0.55, 0.82, 1],
              ease: "easeOut",
            }}
          >
            <div className="relative">
              <JobLeadCard
                tone="good"
                label={job.label}
                amount={job.amount}
                className="h-auto w-full drop-shadow-[0_12px_24px_rgba(16,185,129,0.35)]"
              />
              <motion.span
                className="absolute -right-1 -top-2 rounded-md bg-[#86efac] px-1.5 py-0.5 text-[9px] font-black tracking-wider text-emerald-950"
                animate={{ scale: [0.8, 1.08, 1], opacity: [0, 1, 1] }}
                transition={{ duration: 0.45, delay: i * 0.65 + 0.12, repeat: Infinity, repeatDelay: 3.95 }}
              >
                NEW
              </motion.span>
            </div>
          </motion.div>
        ))}
        <motion.span
          className="mt-1 self-center text-sm font-black tracking-widest text-[#86efac]"
          animate={{ opacity: [0.35, 1, 1, 0.35], scale: [0.92, 1.06, 1, 0.92] }}
          transition={{ duration: 4.4, repeat: Infinity, times: [0, 0.35, 0.75, 1] }}
        >
          +3
        </motion.span>
      </div>
    </Stage>
  );
}

/** Cash: burning bill → bills stacking like blocks */
function CashBefore() {
  return (
    <Stage tone="bad">
      <div className="relative">
        <motion.div
          animate={{ rotate: [0, -5, 4, 0], y: [0, 4, 0] }}
          transition={{ duration: 1.15, repeat: Infinity }}
        >
          <CashBill tone="bad" className="h-28 w-[180px] drop-shadow-[0_12px_28px_rgba(225,29,72,0.35)] sm:h-32 sm:w-[200px]" />
        </motion.div>
        <motion.div
          className="absolute -top-6 left-1/2 -translate-x-1/2"
          animate={{ y: [-2, -18, -2], opacity: [0.75, 1, 0.55], scale: [1, 1.2, 0.95] }}
          transition={{ duration: 0.75, repeat: Infinity }}
        >
          <Flame className="h-14 w-14 text-orange-400" fill="currentColor" />
        </motion.div>
        {[0, 1, 2, 3].map((i) => (
          <motion.span
            key={i}
            className="absolute left-1/2 h-2 w-2 rounded-full bg-orange-300/90"
            style={{ marginLeft: (i - 1.5) * 14 }}
            animate={{ y: [-8, -48], opacity: [0.95, 0], scale: [1, 0.3] }}
            transition={{ duration: 0.95, delay: i * 0.16, repeat: Infinity }}
          />
        ))}
      </div>
    </Stage>
  );
}

const CASH_STACK = 5;
const CASH_BILL_STEP = 30; // strip of each bill visible — stack, not a single blob

function CashAfter() {
  return (
    <Stage tone="good">
      <div className="relative h-[280px] w-[200px]">
        <motion.div
          className="absolute bottom-4 left-1/2 h-4 w-28 -translate-x-1/2 rounded-full bg-[#10b981]/35 blur-md"
          animate={{
            opacity: [0.12, 0.35, 0.55, 0.7, 0.7, 0.12],
            scaleX: [0.5, 0.7, 0.9, 1.05, 1.05, 0.5],
          }}
          transition={{ duration: 5.2, repeat: Infinity, times: [0, 0.18, 0.36, 0.55, 0.85, 1] }}
        />
        {Array.from({ length: CASH_STACK }, (_, i) => {
          const restBottom = 24 + i * CASH_BILL_STEP;
          return (
            <motion.div
              key={i}
              className="absolute left-1/2 w-[168px] -translate-x-1/2 sm:w-[180px]"
              style={{ bottom: restBottom, zIndex: i + 1 }}
              animate={{
                y: [-(190 - i * 12), 0, 0, 0],
                opacity: [0, 1, 1, 0],
                scale: [0.92, 1.04, 1, 1],
              }}
              transition={{
                duration: 5.2,
                delay: i * 0.4,
                repeat: Infinity,
                times: [0, 0.15, 0.8, 1],
                ease: "easeOut",
              }}
            >
              <CashBill
                tone="good"
                className="h-auto w-full drop-shadow-[0_10px_18px_rgba(16,185,129,0.28)]"
              />
            </motion.div>
          );
        })}
      </div>
    </Stage>
  );
}

/** Hours: sand spilling out → time banked and climbing */
const SAND_GRAINS = [
  { x: -10, delay: 0, dur: 1.05 },
  { x: 2, delay: 0.1, dur: 1.2 },
  { x: 12, delay: 0.04, dur: 1.0 },
  { x: -16, delay: 0.2, dur: 1.3 },
  { x: 8, delay: 0.16, dur: 1.1 },
  { x: -4, delay: 0.28, dur: 1.15 },
  { x: 16, delay: 0.24, dur: 1.35 },
  { x: -20, delay: 0.36, dur: 1.05 },
  { x: 0, delay: 0.44, dur: 1.25 },
  { x: 10, delay: 0.5, dur: 1.1 },
] as const;

function HoursBefore() {
  return (
    <Stage tone="bad">
      <div className="relative flex h-[260px] w-[200px] flex-col items-center">
        <motion.div
          className="relative z-10"
          animate={{ rotate: [14, 26, 14], y: [0, 4, 0] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
        >
          <HourglassArt
            tone="bad"
            sandTop={0.7}
            sandBottom={0.15}
            className="h-44 w-32 drop-shadow-[0_16px_32px_rgba(225,29,72,0.35)] sm:h-48 sm:w-36"
          />
        </motion.div>
        <div className="absolute left-1/2 top-[58%] h-[120px] w-32 -translate-x-1/2">
          {SAND_GRAINS.map((g, i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-0 h-2 w-2 rounded-full bg-rose-300"
              style={{ marginLeft: g.x }}
              animate={{
                y: [0, 110],
                opacity: [0, 1, 1, 0],
                scale: [0.5, 1, 0.85, 0.35],
              }}
              transition={{
                duration: g.dur,
                delay: g.delay,
                repeat: Infinity,
                ease: "easeIn",
              }}
            />
          ))}
        </div>
      </div>
    </Stage>
  );
}

function HoursAfter() {
  return (
    <Stage tone="good">
      <div className="relative flex h-[260px] items-end gap-5 sm:gap-7">
        <motion.div
          className="mb-2 self-center"
          animate={{ rotate: [8, 0, 0], opacity: [0.55, 1, 1], scale: [0.92, 1, 1] }}
          transition={{ duration: 4.4, repeat: Infinity, times: [0, 0.28, 1], ease: "easeOut" }}
        >
          <HourglassArt
            tone="good"
            sandTop={0.12}
            sandBottom={0.85}
            className="h-40 w-28 drop-shadow-[0_14px_28px_rgba(16,185,129,0.35)] sm:h-44 sm:w-32"
          />
        </motion.div>

        <div className="relative flex h-full flex-col items-center justify-end pb-2">
          {/* Gauge frame */}
          <div className="relative h-[200px] w-14 overflow-hidden rounded-2xl border border-[#10b981]/35 bg-gradient-to-b from-white/[0.07] to-[#064e3b]/40 shadow-[inset_0_0_24px_rgba(16,185,129,0.12)]">
            {/* tick marks */}
            {[18, 36, 54, 72, 90].map((top) => (
              <span
                key={top}
                className="absolute right-1.5 h-px w-2.5 bg-[#86efac]/45"
                style={{ top: `${top}%` }}
              />
            ))}
            <motion.div
              className="absolute inset-x-1 bottom-1 rounded-xl bg-gradient-to-t from-[#047857] via-[#10b981] to-[#a7f3d0]"
              animate={{
                height: ["10%", "34%", "58%", "82%", "94%", "94%", "10%"],
                filter: [
                  "brightness(0.75)",
                  "brightness(0.9)",
                  "brightness(1.05)",
                  "brightness(1.2)",
                  "brightness(1.35)",
                  "brightness(1.4)",
                  "brightness(0.75)",
                ],
                boxShadow: [
                  "0 0 0 rgba(16,185,129,0)",
                  "0 0 14px rgba(16,185,129,0.2)",
                  "0 0 20px rgba(16,185,129,0.35)",
                  "0 0 28px rgba(52,211,153,0.45)",
                  "0 0 34px rgba(167,243,208,0.55)",
                  "0 0 38px rgba(167,243,208,0.65)",
                  "0 0 0 rgba(16,185,129,0)",
                ],
              }}
              transition={{
                duration: 4.4,
                repeat: Infinity,
                times: [0, 0.2, 0.4, 0.6, 0.78, 0.9, 1],
                ease: "easeOut",
              }}
            />
          </div>
          <motion.span
            className="mt-2 text-[10px] font-black tracking-widest text-[#86efac]"
            animate={{ opacity: [0.4, 0.85, 1, 1, 0.4] }}
            transition={{ duration: 4.4, repeat: Infinity, times: [0, 0.35, 0.7, 0.9, 1] }}
          >
            SAVED
          </motion.span>
        </div>
      </div>
    </Stage>
  );
}

/** Stress: rattled face → calm face */
function StressBefore() {
  return (
    <Stage tone="bad">
      <div className="relative">
        <motion.div
          animate={{
            y: [0, -7, 5, -6, 0],
            rotate: [0, -8, 7, -5, 0],
            scale: [1, 1.04, 0.97, 1.03, 1],
          }}
          transition={{ duration: 1.05, repeat: Infinity }}
        >
          <FaceStressed className="h-40 w-40 drop-shadow-[0_16px_36px_rgba(225,29,72,0.4)] sm:h-44 sm:w-44" />
        </motion.div>
        {/* extra sweat beads flying off */}
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute h-2.5 w-2 rounded-full bg-cyan-300/90"
            style={{ right: 18 + i * 10, top: 28 }}
            animate={{ x: [0, 14 + i * 8], y: [0, 22 + i * 10], opacity: [0.9, 0], scale: [1, 0.4] }}
            transition={{ duration: 0.85, delay: i * 0.25, repeat: Infinity }}
          />
        ))}
      </div>
    </Stage>
  );
}

function StressAfter() {
  return (
    <Stage tone="good">
      <motion.div
        animate={{
          scale: [0.97, 1.04, 1, 1.02, 1],
          y: [4, 0, 0, -2, 0],
        }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <FaceCalm className="h-40 w-40 drop-shadow-[0_16px_36px_rgba(16,185,129,0.4)] sm:h-44 sm:w-44" />
      </motion.div>
    </Stage>
  );
}

function pairScene(id: PairId, relief: boolean) {
  if (id === "jobs") return relief ? <JobsAfter /> : <JobsBefore />;
  if (id === "cash") return relief ? <CashAfter /> : <CashBefore />;
  if (id === "hours") return relief ? <HoursAfter /> : <HoursBefore />;
  return relief ? <StressAfter /> : <StressBefore />;
}

/** Free-floating before → after morph. No card flip, no shell. */
function HeroMetaphor({
  pairIndex,
  reduceMotion,
}: {
  pairIndex: number;
  reduceMotion: boolean;
}) {
  const pair = PAIRS[pairIndex % PAIRS.length];
  const [relief, setRelief] = useState(reduceMotion);

  useEffect(() => {
    if (reduceMotion) {
      setRelief(true);
      return;
    }
    setRelief(false);
    const id = window.setTimeout(() => setRelief(true), RELIEF_AFTER_MS);
    return () => window.clearTimeout(id);
  }, [pairIndex, reduceMotion]);

  return (
    <div className="relative mx-auto w-full max-w-md md:mx-0 md:justify-self-end">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${pair}-${relief ? "after" : "before"}`}
          initial={{ opacity: 0, scale: 0.94, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.03, filter: "blur(8px)" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {pairScene(pair, relief)}
        </motion.div>
      </AnimatePresence>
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

  const activePain = pains[index];
  const support = en ? "We got your back." : "Aquí estamos.";
  // Fit the live line so each pain stretches to the full column width.
  const { ref: painFitRef, px: painPx } = useFitWidth([activePain], [lang, index]);
  const { ref: supportFitRef, px: supportPx } = useFitWidth([support], [lang]);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden md:min-h-[88vh]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 70% at 85% 45%, rgba(16,185,129,0.22) 0%, transparent 58%), radial-gradient(ellipse 40% 45% at 8% 70%, rgba(39,52,68,0.55) 0%, transparent 50%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-5 px-6 pb-10 pt-24 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-x-12 md:gap-y-0 md:pb-12 md:pt-28 lg:gap-x-16">
        {/*
          Mobile: `contents` lets children participate in the parent grid with order
          (headline → metaphor → subtext → CTAs).
          Desktop: becomes one flex stack beside the metaphor — no stretched row gaps.
        */}
        <div className="contents md:col-start-1 md:row-start-1 md:flex md:flex-col md:self-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="order-1 w-full min-w-0 font-display uppercase leading-[0.92] tracking-normal hyphens-none [overflow-wrap:normal] [word-break:normal]"
          >
            <span
              ref={painFitRef as RefObject<HTMLSpanElement>}
              className="relative block w-full whitespace-nowrap font-black text-white"
              style={{ fontSize: `${painPx}px` }}
              aria-live="polite"
            >
              <span className="invisible block" aria-hidden>
                {activePain}
              </span>
              {reduceMotion ? (
                <span className="absolute inset-x-0 top-0 block">{pains[0]}</span>
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activePain}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="absolute inset-x-0 top-0 block"
                  >
                    {activePain}
                  </motion.span>
                </AnimatePresence>
              )}
            </span>
            <span
              ref={supportFitRef as RefObject<HTMLSpanElement>}
              className="mt-2 block w-full whitespace-nowrap font-black text-[#10b981] md:mt-3"
              style={{ fontSize: `${supportPx}px` }}
            >
              {support}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className={`order-3 max-w-xl font-medium leading-snug text-zinc-200 md:mt-7 lg:mt-8 ${
              en ? "text-lg md:text-xl" : "text-base md:text-lg"
            }`}
          >
            {en
              ? "We build the shop apps for trades. Your clients book without the phone tag and you run the work from one job board."
              : "Armamos las apps de taller para oficios. Sus clientes agendan sin el teléfono y usted corre el trabajo desde un tablero."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="order-4 mt-2 flex w-full max-w-md flex-col items-stretch gap-5 sm:max-w-none sm:flex-row sm:items-center sm:gap-4 md:mt-8"
          >
            <Link
              to="/book"
              className="inline-flex min-h-14 items-center justify-center rounded-md bg-[#10b981] px-8 py-4 text-lg font-bold uppercase text-zinc-950 shadow-[0_12px_40px_rgba(16,185,129,0.28)] transition-colors hover:bg-[#0ea672]"
            >
              {en ? "Book a call" : "Agende su llamada"}
            </Link>
            <a
              href="#engines"
              className="inline-flex min-h-12 items-center justify-center text-sm font-bold uppercase tracking-[0.16em] text-zinc-400 transition-colors hover:text-[#10b981] sm:min-h-11 sm:justify-start"
            >
              {en ? "Try a demo" : "Pruebe un demo"}
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="order-2 md:col-start-2 md:row-start-1 md:self-center"
          aria-hidden
        >
          <HeroMetaphor pairIndex={index} reduceMotion={reduceMotion} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
