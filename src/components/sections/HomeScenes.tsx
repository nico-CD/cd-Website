import { useId } from "react";
import { motion } from "framer-motion";

/** Soft mint bloom behind a scene. Keep transforms off the centering class. */
function SceneGlow({ active = true }: { active?: boolean }) {
  return (
    <motion.span
      className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#10b981]/25 blur-2xl"
      animate={{ opacity: active ? 0.85 : 0.28, scale: active ? 1.05 : 0.9 }}
      transition={{ duration: 0.45 }}
      aria-hidden
    />
  );
}

/** Intake: bilingual form lands as a real job ticket. */
export function IntakeScene({ active = true }: { active?: boolean }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="relative mx-auto flex h-[112px] w-[148px] items-center justify-center">
      <SceneGlow active={active} />
      <svg viewBox="0 0 148 112" className="relative z-10 h-full w-full drop-shadow-[0_16px_28px_rgba(16,185,129,0.28)]" aria-hidden>
        <defs>
          <linearGradient id={`intakeSheet-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#134e4a" />
          </linearGradient>
          <linearGradient id={`intakeTicket-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#047857" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
        {/* form sheet */}
        <rect x="8" y="14" width="78" height="84" rx="10" fill={`url(#intakeSheet-${uid})`} stroke="rgba(167,243,208,0.35)" strokeWidth="1.5" />
        <rect x="18" y="28" width="36" height="8" rx="3" fill="#6ee7b7" opacity="0.85" />
        <rect x="18" y="44" width="52" height="5" rx="2.5" fill="rgba(236,253,245,0.35)" />
        <rect x="18" y="56" width="44" height="5" rx="2.5" fill="rgba(236,253,245,0.25)" />
        <rect x="18" y="68" width="48" height="5" rx="2.5" fill="rgba(236,253,245,0.2)" />
        {/* EN / ES chips */}
        <rect x="18" y="80" width="22" height="10" rx="4" fill="#10b981" />
        <text x="29" y="88" fill="#022c22" fontSize="7" fontWeight="800" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">
          EN
        </text>
        <rect x="44" y="80" width="22" height="10" rx="4" fill="rgba(16,185,129,0.25)" stroke="#6ee7b7" strokeWidth="1" />
        <text x="55" y="88" fill="#a7f3d0" fontSize="7" fontWeight="800" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">
          ES
        </text>
        {/* job ticket landing */}
        <g>
          <rect x="78" y="34" width="62" height="52" rx="9" fill={`url(#intakeTicket-${uid})`} />
          <rect x="86" y="44" width="28" height="5" rx="2.5" fill="#ecfdf5" opacity="0.9" />
          <rect x="86" y="54" width="40" height="4" rx="2" fill="rgba(236,253,245,0.45)" />
          <rect x="86" y="64" width="32" height="4" rx="2" fill="rgba(236,253,245,0.35)" />
          <circle cx="128" cy="70" r="8" fill="#064e3b" opacity="0.55" />
          <text x="128" y="73" fill="#ecfdf5" fontSize="9" fontWeight="800" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">
            $
          </text>
        </g>
        {/* flight path */}
        <path d="M86 56c8-10 18-12 28-8" fill="none" stroke="#a7f3d0" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.7" />
      </svg>
    </div>
  );
}

/** Board: open jobs with a status pulse. */
export function BoardScene({ active = true }: { active?: boolean }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="relative mx-auto flex h-[112px] w-[148px] items-center justify-center">
      <SceneGlow active={active} />
      <svg viewBox="0 0 148 112" className="relative z-10 h-full w-full drop-shadow-[0_16px_28px_rgba(16,185,129,0.28)]" aria-hidden>
        <defs>
          <linearGradient id={`boardShell-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
        </defs>
        <rect x="22" y="8" width="104" height="96" rx="16" fill={`url(#boardShell-${uid})`} stroke="rgba(167,243,208,0.4)" strokeWidth="2" />
        <rect x="38" y="14" width="72" height="6" rx="3" fill="#1f2937" />
        <rect x="32" y="28" width="84" height="18" rx="6" fill="#064e3b" />
        <rect x="38" y="33" width="40" height="4" rx="2" fill="#6ee7b7" />
        <rect x="38" y="40" width="24" height="3" rx="1.5" fill="rgba(167,243,208,0.45)" />
        <rect x="92" y="32" width="18" height="10" rx="4" fill="#10b981" />
        <rect x="32" y="52" width="84" height="18" rx="6" fill="#134e4a" opacity="0.85" />
        <rect x="38" y="57" width="36" height="4" rx="2" fill="#a7f3d0" opacity="0.7" />
        <rect x="38" y="64" width="28" height="3" rx="1.5" fill="rgba(167,243,208,0.35)" />
        <rect x="92" y="56" width="18" height="10" rx="4" fill="rgba(16,185,129,0.35)" stroke="#6ee7b7" strokeWidth="1" />
        <rect x="32" y="76" width="84" height="18" rx="6" fill="#0f766e" opacity="0.55" />
        <rect x="38" y="81" width="32" height="4" rx="2" fill="#ecfdf5" opacity="0.55" />
        <rect x="92" y="80" width="18" height="10" rx="4" fill="rgba(236,253,245,0.15)" stroke="rgba(236,253,245,0.35)" strokeWidth="1" />
      </svg>
    </div>
  );
}

/** Money trail: quoted → done → paid with a bill stack. */
export function MoneyScene({ active = true }: { active?: boolean }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="relative mx-auto flex h-[112px] w-[148px] items-center justify-center">
      <SceneGlow active={active} />
      <svg viewBox="0 0 148 112" className="relative z-10 h-full w-full drop-shadow-[0_16px_28px_rgba(16,185,129,0.28)]" aria-hidden>
        <defs>
          <linearGradient id={`moneyBill-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="55%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#6ee7b7" />
          </linearGradient>
        </defs>
        {/* trail chips */}
        <rect x="10" y="18" width="40" height="16" rx="8" fill="rgba(16,185,129,0.2)" stroke="#6ee7b7" strokeWidth="1.2" />
        <text x="30" y="29" fill="#a7f3d0" fontSize="8" fontWeight="800" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">
          QUOTE
        </text>
        <rect x="54" y="18" width="40" height="16" rx="8" fill="rgba(16,185,129,0.28)" stroke="#6ee7b7" strokeWidth="1.2" />
        <text x="74" y="29" fill="#a7f3d0" fontSize="8" fontWeight="800" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">
          DONE
        </text>
        <rect x="98" y="18" width="40" height="16" rx="8" fill="#10b981" />
        <text x="118" y="29" fill="#022c22" fontSize="8" fontWeight="800" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">
          PAID
        </text>
        <path d="M50 26h4M94 26h4" stroke="#6ee7b7" strokeWidth="1.5" opacity="0.6" />
        {/* bill stack */}
        <rect x="38" y="54" width="72" height="36" rx="7" fill="#064e3b" />
        <rect x="34" y="48" width="72" height="36" rx="7" fill="#047857" />
        <rect x="30" y="42" width="72" height="36" rx="7" fill={`url(#moneyBill-${uid})`} />
        <rect x="36" y="48" width="60" height="24" rx="5" fill="none" stroke="rgba(236,253,245,0.4)" strokeWidth="1.3" />
        <circle cx="66" cy="60" r="9" fill="none" stroke="#ecfdf5" strokeWidth="1.5" />
        <text x="66" y="64" fill="#ecfdf5" fontSize="11" fontWeight="800" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">
          $
        </text>
      </svg>
    </div>
  );
}

/** Demo: phone with play mark. */
export function DemoScene({ active = true }: { active?: boolean }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="relative mx-auto flex h-[132px] w-[120px] items-center justify-center">
      <SceneGlow active={active} />
      <svg viewBox="0 0 120 132" className="relative z-10 h-full w-full drop-shadow-[0_18px_32px_rgba(16,185,129,0.32)]" aria-hidden>
        <defs>
          <linearGradient id={`demoPhone-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1f2937" />
            <stop offset="100%" stopColor="#0b1220" />
          </linearGradient>
          <linearGradient id={`demoScreen-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#064e3b" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <rect x="28" y="8" width="64" height="116" rx="14" fill={`url(#demoPhone-${uid})`} stroke="rgba(167,243,208,0.45)" strokeWidth="2" />
        <rect x="36" y="20" width="48" height="84" rx="6" fill={`url(#demoScreen-${uid})`} />
        <rect x="48" y="12" width="24" height="4" rx="2" fill="#374151" />
        <circle cx="60" cy="62" r="14" fill="rgba(2,44,34,0.45)" />
        <path d="M56 54v16l14-8z" fill="#ecfdf5" />
        <rect x="42" y="112" width="36" height="4" rx="2" fill="#374151" />
      </svg>
    </div>
  );
}

/** Book: calendar with a locked call slot. */
export function BookScene({ active = true }: { active?: boolean }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="relative mx-auto flex h-[132px] w-[140px] items-center justify-center">
      <SceneGlow active={active} />
      <svg viewBox="0 0 140 132" className="relative z-10 h-full w-full drop-shadow-[0_18px_32px_rgba(16,185,129,0.32)]" aria-hidden>
        <defs>
          <linearGradient id={`calTop-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>
        <rect x="18" y="24" width="104" height="92" rx="12" fill="#0f172a" stroke="rgba(167,243,208,0.4)" strokeWidth="2" />
        <rect x="18" y="24" width="104" height="28" rx="12" fill={`url(#calTop-${uid})`} />
        <rect x="18" y="40" width="104" height="12" fill="#047857" />
        <circle cx="42" cy="18" r="5" fill="#6ee7b7" />
        <circle cx="98" cy="18" r="5" fill="#6ee7b7" />
        <rect x="40" y="14" width="4" height="16" rx="2" fill="#ecfdf5" />
        <rect x="96" y="14" width="4" height="16" rx="2" fill="#ecfdf5" />
        {/* grid */}
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={30 + col * 22}
              y={58 + row * 18}
              width="14"
              height="12"
              rx="3"
              fill={row === 1 && col === 2 ? "#10b981" : "rgba(167,243,208,0.18)"}
            />
          )),
        )}
        <text x="70" y="42" fill="#ecfdf5" fontSize="10" fontWeight="800" fontFamily="ui-sans-serif, system-ui" textAnchor="middle">
          CALL
        </text>
      </svg>
    </div>
  );
}

/** Build: shop app scaffolding into place. */
export function BuildScene({ active = true }: { active?: boolean }) {
  const uid = useId().replace(/:/g, "");
  return (
    <div className="relative mx-auto flex h-[132px] w-[148px] items-center justify-center">
      <SceneGlow active={active} />
      <svg viewBox="0 0 148 132" className="relative z-10 h-full w-full drop-shadow-[0_18px_32px_rgba(16,185,129,0.32)]" aria-hidden>
        <defs>
          <linearGradient id={`buildFrame-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="100%" stopColor="#134e4a" />
          </linearGradient>
        </defs>
        {/* frame */}
        <rect x="24" y="22" width="100" height="88" rx="12" fill={`url(#buildFrame-${uid})`} stroke="#6ee7b7" strokeWidth="2" strokeDasharray="6 4" />
        <rect x="36" y="36" width="76" height="10" rx="4" fill="#10b981" opacity="0.9" />
        <rect x="36" y="54" width="52" height="8" rx="3" fill="rgba(167,243,208,0.45)" />
        <rect x="36" y="68" width="64" height="8" rx="3" fill="rgba(167,243,208,0.3)" />
        <rect x="36" y="84" width="40" height="14" rx="6" fill="#10b981" />
        {/* wrench accent */}
        <g transform="translate(104 78) rotate(-25)">
          <rect x="0" y="4" width="28" height="6" rx="3" fill="#a7f3d0" />
          <circle cx="0" cy="7" r="8" fill="none" stroke="#a7f3d0" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}
