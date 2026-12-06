import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CAL_LINK } from "@/data/booking";

type Props = {
  calLink?: string;
  className?: string;
  /** Min height for the inline embed shell. */
  minHeight?: number;
};

/**
 * Dark Cal.com inline embed. Brand mint matches the site.
 * Prefer this over any other scheduler.
 */
export function CalBooking({
  calLink = CAL_LINK,
  className = "",
  minHeight = 640,
}: Props) {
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

  return (
    <div className={`w-full overflow-hidden bg-[#07090c] ${className}`} style={{ minHeight }}>
      <Cal
        namespace={calLink}
        calLink={calLink}
        style={{ width: "100%", height: "100%", overflow: "scroll", minHeight }}
        config={{
          layout: "month_view",
          theme: "dark",
        }}
      />
    </div>
  );
}
