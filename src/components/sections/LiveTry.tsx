import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ExternalLink, Loader2 } from "lucide-react";
import { useTranslation } from "@/components/LanguageProvider";
import {
  PREVIEW_TRADES,
  demoPreviewUrl,
  isPreviewTrade,
} from "@/data/trades";

type ViewMode = "client" | "owner";
type DeviceMode = "mobile" | "desktop";

const PHONE_W = 390;
const PHONE_H = 780;

function preferMobile() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 639px)").matches;
}

const LiveTry = () => {
  const { lang } = useTranslation();
  const en = lang === "en";
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const requested = searchParams.get("trade");
  const activeTrade = isPreviewTrade(requested) ? requested : "hvac";
  const trade = PREVIEW_TRADES.find((item) => item.id === activeTrade) ?? PREVIEW_TRADES[0]!;

  const [view, setView] = useState<ViewMode>("client");
  const [device, setDevice] = useState<DeviceMode>(() => (preferMobile() ? "mobile" : "desktop"));
  const [biz, setBiz] = useState("");
  const [appliedBiz, setAppliedBiz] = useState("");
  const [loading, setLoading] = useState(true);
  const [frameReady, setFrameReady] = useState(false);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const phoneShellRef = useRef<HTMLDivElement | null>(null);
  const [phoneScale, setPhoneScale] = useState(1);

  const previewUrl = useMemo(() => {
    if (!trade.demoUrl) return "";
    return demoPreviewUrl(trade.demoUrl, {
      owner: view === "owner",
      biz: appliedBiz,
      lang: en ? "en" : "es",
    });
  }, [trade.demoUrl, view, appliedBiz, en]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setDevice(mq.matches ? "mobile" : "desktop");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = phoneShellRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      if (w > 0) setPhoneScale(Math.min(1, w / PHONE_W));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [device]);

  useEffect(() => {
    const el = previewRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setFrameReady(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setFrameReady(true);
          io.disconnect();
        }
      },
      { rootMargin: "240px 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!frameReady || !previewUrl) return;
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 10000);
    return () => window.clearTimeout(timer);
  }, [frameReady, previewUrl]);

  const selectTrade = (id: string) => {
    const next = new URLSearchParams(searchParams);
    if (id === "hvac") next.delete("trade");
    else next.set("trade", id);
    const query = next.toString();
    navigate({ pathname: "/", search: query ? `?${query}` : "", hash: "#try" }, { replace: true });
    setView("client");
  };

  const labelFor = (id: string, labelEn: string, labelEs: string) => {
    if (id === "construction") return en ? "Contracting" : "Contratación";
    return en ? labelEn : labelEs;
  };

  return (
    <section id="try" className="relative scroll-mt-28 overflow-hidden bg-[#c9d4db] px-6 py-14 text-[#122027] md:py-28">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div>
          <h2 className="font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-[0.02em] text-[#122027] md:text-5xl">
            {en ? (
              "Look inside a demo shop app."
            ) : (
              <>
                <span className="block">Mire dentro de</span>
                <span className="block">una app demo.</span>
              </>
            )}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#1c2c34] md:mt-5 md:text-xl">
            {en
              ? "Look at what the client sees, then switch to the owner board you run the job on."
              : "Mire lo que ve el cliente y luego cambie al tablero de dueño donde usted corre el trabajo."}
          </p>
        </div>

        <div className="mt-8 border border-[#7d909b] bg-[#e7eef1] md:mt-10">
        <div className="p-4 md:p-6">
        <div
          className="flex gap-5 overflow-x-auto border-b border-[#7d909b] pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label={en ? "Trade" : "Oficio"}
        >
          {PREVIEW_TRADES.map((item) => {
            const active = item.id === activeTrade;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectTrade(item.id)}
                className={`shrink-0 border-b-2 pb-2 text-sm font-semibold transition-colors ${
                  active ? "border-[#0b6b4d] text-[#122027]" : "border-transparent text-[#2c4049] hover:text-[#122027]"
                }`}
              >
                {labelFor(item.id, item.labelEn, item.labelEs)}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex w-full flex-col gap-1 rounded-md border border-[#7d909b] bg-[#d5dee4] p-1 sm:inline-flex sm:w-auto sm:flex-row">
          <button
            type="button"
            onClick={() => setView("client")}
            className={`min-h-10 rounded px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              view === "client" ? "bg-[#10b981] text-zinc-950" : "text-[#1c2c34] hover:text-[#122027]"
            }`}
            aria-pressed={view === "client"}
          >
            {en ? "What clients see" : "Lo que ven sus clientes"}
          </button>
          <button
            type="button"
            onClick={() => setView("owner")}
            className={`min-h-10 rounded px-3.5 py-1.5 text-sm font-semibold transition-colors ${
              view === "owner" ? "bg-[#10b981] text-zinc-950" : "text-[#1c2c34] hover:text-[#122027]"
            }`}
            aria-pressed={view === "owner"}
          >
            {en ? "What you see" : "Lo que usted ve"}
          </button>
        </div>

        <div
          ref={previewRef}
          className={`relative mt-5 md:mt-6 ${device === "desktop" ? "overflow-hidden border border-[#7d909b] bg-[#09090b]" : ""}`}
        >
          {device === "mobile" ? (
            <div ref={phoneShellRef} className="mx-auto w-full max-w-[390px]">
              <div
                className="relative w-full overflow-hidden border border-[#7d909b] bg-[#09090b]"
                style={{ height: PHONE_H * phoneScale }}
              >
                <div
                  className="absolute left-0 top-0 origin-top-left"
                  style={{
                    width: PHONE_W,
                    height: PHONE_H,
                    transform: `scale(${phoneScale})`,
                  }}
                >
                  {frameReady ? (
                    <iframe
                      key={previewUrl}
                      title={`${trade.labelEn} demo`}
                      src={previewUrl}
                      width={PHONE_W}
                      height={PHONE_H}
                      className="block border-0 bg-[#07090c]"
                      style={{ width: PHONE_W, height: PHONE_H }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allow="clipboard-write; fullscreen"
                      onLoad={() => setLoading(false)}
                    />
                  ) : null}
                </div>
              </div>
            </div>
          ) : (
            <div className="relative h-[min(72vh,760px)] w-full overflow-hidden bg-[#09090b]">
              {frameReady ? (
                <iframe
                  key={previewUrl}
                  title={`${trade.labelEn} demo`}
                  src={previewUrl}
                  className="h-full w-full border-0 bg-[#07090c]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allow="clipboard-write; fullscreen"
                  onLoad={() => setLoading(false)}
                />
              ) : null}
            </div>
          )}

          <div
            className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#07090c]/90 transition-opacity duration-300 ${
              loading ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={!loading}
          >
            <Loader2 className="h-8 w-8 animate-spin text-[#10b981]" />
            <p className="text-sm font-semibold text-zinc-300">{en ? "Loading demo…" : "Cargando demo…"}</p>
          </div>
        </div>

        </div>

        <div className="border-t border-[#7d909b] bg-[#b7c6cf] px-4 py-4 md:px-6 md:py-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <form
              className="flex w-full items-center gap-2 sm:max-w-md"
              onSubmit={(event) => {
                event.preventDefault();
                setAppliedBiz(biz.trim());
              }}
            >
              <label className="sr-only" htmlFor="shop-name">
                {en ? "Shop name" : "Nombre del taller"}
              </label>
              <input
                id="shop-name"
                value={biz}
                onChange={(event) => setBiz(event.target.value)}
                placeholder={en ? "Put a shop name on it" : "Póngale un nombre de taller"}
                className="min-h-11 flex-1 border border-[#7d909b] bg-[#e7eef1] px-3 text-sm text-[#122027] placeholder:text-[#2c4049] focus:border-[#0b6b4d] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex min-h-11 shrink-0 items-center justify-center border border-[#0b6b4d] bg-[#10b981] px-4 text-sm font-semibold text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_2px_0_#0b6b4d,0_8px_14px_-8px_rgba(11,107,77,0.55)] transition-[background-color,transform,box-shadow] hover:bg-[#12c98d] active:translate-y-[2px] active:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_0_#0b6b4d]"
              >
                {en ? "Apply" : "Aplicar"}
              </button>
            </form>

            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 border border-[#7d909b] bg-[#e7eef1] px-4 text-sm font-semibold text-[#122027] transition-colors hover:border-[#0b6b4d] sm:w-auto"
            >
              {en ? "Open full demo" : "Abrir demo completo"}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <p className="mt-4 text-base font-medium leading-relaxed text-[#122027]">
            {en ? "This one is just the demo. Yours carries your name, branding, and trade. " : "Esta es solo la demo. La suya lleva su nombre, su marca y su oficio. "}
            <Link to="/book?trade=custom" className="whitespace-nowrap font-semibold text-[#122027] underline decoration-[#122027]/40 underline-offset-4 hover:decoration-[#122027]">
              {en ? "Need a different trade?" : "¿Necesita otro oficio?"}
            </Link>
          </p>
        </div>
        </div>
      </div>
    </section>
  );
};

export default LiveTry;
