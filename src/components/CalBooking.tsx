import { useEffect, useRef } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CAL_LINK } from "@/data/booking";

type Props = {
  calLink?: string;
  className?: string;
  /** Min height for the inline embed shell. */
  minHeight?: number;
};

const MAX_EMBED_PX = 672;
/** Side-by-side month view reports a short booker; stacked mobile/tablet is taller. */
const COMPACT_BOOKER_MAX = 620;
/** Hide the Cal.com mark that sits under the calendar on laptop, tablet, and desktop. */
const BRAND_CROP_PX = 56;

function embedCap() {
  if (typeof window === "undefined") return MAX_EMBED_PX;
  return Math.min(MAX_EMBED_PX, Math.max(520, window.innerHeight - 160));
}

/** Side-by-side calendar is ~570px and the booking form is ~530px. Stacked layouts run taller. */
const COMPACT_MIN_PX = 500;

function shellHeightFor(reported: number, cap: number, minHeight: number) {
  if (reported > cap) return { shell: cap, iframe: cap };
  const compact = reported >= COMPACT_MIN_PX && reported <= COMPACT_BOOKER_MAX;
  if (!compact) {
    return { shell: Math.max(reported, minHeight), iframe: reported };
  }
  return { shell: Math.max(reported - BRAND_CROP_PX, 450), iframe: reported };
}

/**
 * Dark Cal.com inline embed. Brand mint matches the site.
 * Prefer this over any other scheduler.
 */
export function CalBooking({
  calLink = CAL_LINK,
  className = "",
  minHeight = 520,
}: Props) {
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    void (async () => {
      const cal = await getCalApi({ namespace: calLink });
      cal("ui", {
        theme: "dark",
        hideEventTypeDetails: true,
        layout: "month_view",
        styles: {
          branding: { brandColor: "#10b981" },
        },
        cssVarsPerTheme: {
          dark: {
            "cal-brand": "#10b981",
          },
        },
      });
    })();
  }, [calLink]);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const clamp = () => {
      const iframe = shell.querySelector("iframe");
      if (!(iframe instanceof HTMLIFrameElement)) return;

      const reported = Number.parseFloat(iframe.style.height);
      if (!Number.isFinite(reported) || reported <= 0) return;

      const cap = embedCap();
      const next = shellHeightFor(reported, cap, minHeight);
      const shellPx = `${next.shell}px`;
      const iframePx = `${next.iframe}px`;

      if (shell.style.height !== shellPx) shell.style.height = shellPx;
      if (shell.style.minHeight !== shellPx) shell.style.minHeight = `${Math.min(next.shell, minHeight)}px`;

      if (reported > cap) {
        if (iframe.style.height !== iframePx) iframe.style.height = iframePx;
        if (iframe.style.maxHeight !== iframePx) iframe.style.maxHeight = iframePx;
        return;
      }

      if (iframe.style.maxHeight) iframe.style.maxHeight = "";
    };

    const observer = new MutationObserver(clamp);
    observer.observe(shell, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style"],
    });
    clamp();
    window.addEventListener("resize", clamp);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", clamp);
    };
  }, [minHeight]);

  return (
    <div
      ref={shellRef}
      className={`cal-booking-shell w-full overflow-hidden bg-[#07090c] ${className}`}
      style={{ minHeight, maxHeight: MAX_EMBED_PX }}
    >
      <Cal
        namespace={calLink}
        calLink={calLink}
        style={{ width: "100%", height: "100%", overflow: "auto", minHeight }}
        config={{
          layout: "month_view",
          theme: "dark",
        }}
      />
    </div>
  );
}
