import { useId } from "react";
import { motion } from "framer-motion";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

/** Mini bill for missed-jobs stack. */
function MiniBill({ className = "", hot = false }: { className?: string; hot?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const fillId = `tbill-${uid}`;
  return (
    <svg viewBox="0 0 160 78" className={className} aria-hidden>
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="1" y2="1">
          {hot ? (
            <>
              <stop offset="0%" stopColor="#9f1239" />
              <stop offset="55%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#fb7185" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#059669" />
              <stop offset="55%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#6ee7b7" />
            </>
          )}
        </linearGradient>
      </defs>
      <rect x="4" y="8" width="152" height="66" rx="8" fill={hot ? "#881337" : "#064e3b"} />
      <rect x="0" y="0" width="152" height="66" rx="8" fill={`url(#${fillId})`} />
      <rect x="6" y="6" width="140" height="54" rx="5" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" />
      <circle cx="76" cy="33" r="12" fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="1.4" />
      <text
        x="76"
        y="38"
        fill="#ecfdf5"
        fontSize="14"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui"
        textAnchor="middle"
      >
        $
      </text>
    </svg>
  );
}

/** Missed jobs — cash stacking as the leak grows. Compact on phone. */
export function MissedJobsVisual({ monthly }: { monthly: number }) {
  const heat = clamp(monthly / 8000, 0.15, 1);
  const count = Math.max(2, Math.round(2 + heat * 3));
  return (
    <div className="relative h-[88px] w-[96px] sm:mx-auto sm:mb-5 sm:h-[140px] sm:w-[160px]">
      <motion.div
        className="absolute bottom-0.5 left-1/2 h-2 w-14 -translate-x-1/2 rounded-full bg-[#10b981]/30 blur-md sm:bottom-1 sm:h-3 sm:w-24"
        animate={{ opacity: 0.2 + heat * 0.55, scaleX: 0.6 + heat * 0.5 }}
        transition={{ duration: 0.45 }}
      />
      {Array.from({ length: count }, (_, i) => (
        <motion.div
          key={`${count}-${i}`}
          className="absolute left-1/2 w-[84px] -translate-x-1/2 sm:w-[140px]"
          initial={{ y: -48, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.08, duration: 0.35, ease: "easeOut" }}
          style={{ bottom: 4 + i * 14, zIndex: i + 1 }}
        >
          <MiniBill className="h-auto w-full drop-shadow-[0_8px_14px_rgba(16,185,129,0.28)]" />
        </motion.div>
      ))}
    </div>
  );
}

/** Slow replies — clock with time bleeding out. */
export function ReplyLeakVisual({ monthly }: { monthly: number }) {
  const uid = useId().replace(/:/g, "");
  const heat = clamp(monthly / 6000, 0.2, 1);
  const sweep = 40 + heat * 220;
  return (
    <div className="relative flex h-[88px] w-[88px] items-center justify-center sm:mx-auto sm:mb-5 sm:h-[140px] sm:w-[140px]">
      <svg viewBox="0 0 120 120" className="h-[88px] w-[88px] drop-shadow-[0_12px_28px_rgba(16,185,129,0.3)] sm:h-32 sm:w-32" aria-hidden>
        <defs>
          <radialGradient id={`clk-${uid}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#134e4a" />
            <stop offset="100%" stopColor="#022c22" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="48" fill={`url(#clk-${uid})`} stroke="#6ee7b7" strokeWidth="2.5" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const x1 = 60 + Math.cos(rad) * 38;
          const y1 = 60 + Math.sin(rad) * 38;
          const x2 = 60 + Math.cos(rad) * 44;
          const y2 = 60 + Math.sin(rad) * 44;
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#a7f3d0" strokeWidth="2" strokeLinecap="round" />;
        })}
        <motion.g
          animate={{ rotate: sweep }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ transformOrigin: "60px 60px" }}
        >
          <line x1="60" y1="60" x2="60" y2="28" stroke="#ecfdf5" strokeWidth="3" strokeLinecap="round" />
        </motion.g>
        <line x1="60" y1="60" x2="82" y2="60" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="60" cy="60" r="4" fill="#86efac" />
      </svg>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute h-2 w-2 rounded-full bg-rose-400"
          style={{ left: "72%", top: "30%" }}
          animate={{ x: [0, 18 + i * 8], y: [0, 28 + i * 10], opacity: [0.9, 0], scale: [1, 0.4] }}
          transition={{ duration: 1.1, delay: i * 0.22, repeat: Infinity }}
        />
      ))}
    </div>
  );
}

/** Capacity — rising saved-hours column. */
export function CapacityVisual({ hours }: { hours: number }) {
  const fill = clamp(hours / 2500, 0.08, 0.96);
  return (
    <div className="relative flex h-[88px] items-end justify-center gap-2 sm:mx-auto sm:mb-5 sm:h-[150px] sm:gap-4">
      <svg viewBox="0 0 64 96" className="hidden h-28 w-20 opacity-80 sm:block" aria-hidden>
        <rect x="8" y="4" width="48" height="8" rx="2" fill="#064e3b" />
        <rect x="8" y="84" width="48" height="8" rx="2" fill="#064e3b" />
        <path
          d="M14 12h36l-14 30 14 30H14l14-30-14-30z"
          fill="rgba(16,185,129,0.12)"
          stroke="#6ee7b7"
          strokeWidth="2"
        />
        <rect x="30" y="40" width="4" height="16" rx="1" fill="#34d399" opacity="0.7" />
      </svg>
      <div className="relative h-[88px] w-10 overflow-hidden rounded-2xl border border-[#10b981]/40 bg-white/[0.05] sm:h-[130px] sm:w-12">
        {[20, 40, 60, 80].map((t) => (
          <span key={t} className="absolute right-1 h-px w-2 bg-[#86efac]/40" style={{ top: `${t}%` }} />
        ))}
        <motion.div
          className="absolute inset-x-1 bottom-1 rounded-xl bg-gradient-to-t from-[#047857] via-[#10b981] to-[#a7f3d0]"
          animate={{ height: `${fill * 100}%` }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{
            boxShadow: `0 0 ${12 + fill * 24}px rgba(16,185,129,${0.2 + fill * 0.4})`,
            filter: `brightness(${0.75 + fill * 0.55})`,
          }}
        />
      </div>
    </div>
  );
}

/** Job price — charge tag with margin ring. */
export function PriceVisual({ price, marginPct }: { price: number; marginPct: number }) {
  const uid = useId().replace(/:/g, "");
  const ring = clamp(marginPct / 40, 0.15, 1);
  const r = 42;
  const c = 2 * Math.PI * r;
  const dash = c * ring;
  return (
    <div className="relative flex h-[88px] w-[88px] items-center justify-center sm:mx-auto sm:mb-5 sm:h-[150px] sm:w-[150px]">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
        <motion.circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke={`url(#priceRing-${uid})`}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          transform="rotate(-90 60 60)"
          initial={{ strokeDasharray: `0 ${c}` }}
          animate={{ strokeDasharray: `${dash} ${c}` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id={`priceRing-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#a7f3d0" />
          </linearGradient>
        </defs>
      </svg>
      <motion.div
        className="relative z-10 rounded-lg border border-[#10b981]/50 bg-gradient-to-br from-[#064e3b] to-[#022c22] px-2.5 py-2 text-center shadow-[0_12px_32px_rgba(16,185,129,0.3)] sm:px-4 sm:py-3"
        key={Math.round(price)}
        initial={{ scale: 0.92, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <p className="text-[9px] font-bold uppercase tracking-wider text-[#86efac] sm:text-[10px]">Charge</p>
        <p className="font-display text-sm font-black tabular-nums text-white sm:text-xl">
          ${Math.round(price).toLocaleString("en-US")}
        </p>
      </motion.div>
    </div>
  );
}
