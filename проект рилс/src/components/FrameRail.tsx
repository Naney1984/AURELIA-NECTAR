import { useEffect, useRef, useState, type CSSProperties } from "react";
import { FRAMES } from "../frames";

const KEYS = [
  { src: FRAMES.impact, t: 1.6 },
  { src: FRAMES.sphere, t: 6.8 },
  { src: FRAMES.honey, t: 11.6 },
  { src: FRAMES.ribbon, t: 16.2 },
  { src: FRAMES.impact, t: 19.2 },
];

const SEGS = [
  { id: "hook", from: 0, to: 0.5, label: "ХУК" },
  { id: "beat-1", from: 0.5, to: 7, label: "БИТ 1" },
  { id: "beat-2", from: 7, to: 14, label: "БИТ 2" },
  { id: "beat-3", from: 14, to: 18, label: "БИТ 3" },
  { id: "loop", from: 18, to: 20, label: "ПЕТЛЯ" },
];

const PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const a = (i / 18) * Math.PI * 2 + (i % 3) * 0.31;
  const d = 46 + ((i * 37) % 62);
  return {
    bx: `${(Math.cos(a) * d).toFixed(1)}px`,
    by: `${(Math.sin(a) * d * 1.25).toFixed(1)}px`,
    bs: (0.5 + ((i * 17) % 10) / 7).toFixed(2),
    delay: `${(i % 5) * 18}ms`,
    size: 3 + (i % 3) * 2,
  };
});

const fmt = (t: number) => {
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${String(m).padStart(2, "0")}:${s.toFixed(1).padStart(4, "0")}`;
};

function blend(t: number): number[] {
  if (t <= KEYS[0].t) return KEYS.map((_, i) => (i === 0 ? 1 : 0));
  let i = 0;
  for (let k = 0; k < KEYS.length; k++) if (t >= KEYS[k].t) i = k;
  if (i >= KEYS.length - 1) return KEYS.map((_, k) => (k === KEYS.length - 1 ? 1 : 0));
  const span = KEYS[i + 1].t - KEYS[i].t;
  let u = (t - KEYS[i].t) / span;
  u = Math.min(1, Math.max(0, (u - 0.36) / 0.36));
  const e = u * u * (3 - 2 * u);
  return KEYS.map((_, k) => (k === i ? 1 - e : k === i + 1 ? e : 0));
}

export default function FrameRail({ regionId }: { regionId: string }) {
  const [t, setT] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const prevT = useRef(0);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = document.getElementById(regionId);
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const start = rect.top + window.scrollY;
      const end = start + el.offsetHeight - window.innerHeight;
      const span = end - start;
      const p = span > 40 ? Math.min(1, Math.max(0, (window.scrollY - start) / span)) : 0;
      const next = p * 20;
      if (prevT.current >= 0.5 && next < 0.5) setFlashKey((k) => k + 1);
      prevT.current = next;
      setT(next);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [regionId]);

  const op = blend(t);
  const active = [...SEGS].reverse().find((s) => t >= s.from) ?? SEGS[0];
  const looped = t >= 18;

  return (
    <div className="w-full flex flex-col items-center lg:items-end gap-3">
      <div className="label flex w-full items-center justify-between text-mute">
        <span className="text-gold">PREVIEW · 9:16</span>
        <span className="mono text-[10px] tracking-[0.18em]">1080×1920</span>
      </div>

      <div className="relative w-[min(72vw,252px)] lg:w-[330px]">
        <div className="relative aspect-[9/16] overflow-hidden bg-black border border-gold/20">
          {KEYS.map((k, i) => (
            <img
              key={i}
              src={k.src}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ opacity: op[i] }}
              loading="eager"
              decoding="async"
            />
          ))}

          {/* haze + light leak + vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,11,.55) 0%, rgba(10,10,11,0) 34%, rgba(10,10,11,0) 62%, rgba(10,10,11,.78) 100%)",
            }}
          />
          <div className="vignette pointer-events-none absolute inset-0" />

          {/* hook flash + particles — играет один раз на каждый удар */}
          <div key={flashKey} className="absolute inset-0 pointer-events-none">
            <div
              className="flash-fade absolute inset-0"
              style={{
                background:
                  "radial-gradient(58% 34% at 50% 52%, rgba(255,233,184,.72) 0%, rgba(232,180,74,.34) 38%, rgba(232,180,74,0) 72%)",
              }}
            />
            <div className="absolute left-1/2 top-[52%] flare h-px w-[140%] -translate-x-1/2 bg-gradient-to-r from-transparent via-goldhi to-transparent" />
            <div className="absolute inset-0">
              {PARTICLES.map((p, i) => (
                <span
                  key={i}
                  className="burst-dot"
                  style={
                    {
                      width: p.size,
                      height: p.size,
                      marginLeft: -p.size / 2,
                      marginTop: -p.size / 2,
                      "--bx": p.bx,
                      "--by": p.by,
                      "--bs": p.bs,
                      animationDelay: p.delay,
                      animationIterationCount: 1,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          </div>

          {/* frame furniture */}
          <div className="absolute inset-0 pointer-events-none">
            <span className="absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l border-t border-gold/50" />
            <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 border-r border-t border-gold/50" />
            <span className="absolute bottom-1.5 left-1.5 h-2.5 w-2.5 border-b border-l border-gold/50" />
            <span className="absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-gold/50" />
          </div>

          {/* readout */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3">
            <span className="label flex items-center gap-1.5 text-bone/85">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-gold"
                style={{ opacity: t < 20 ? 1 : 0.4 }}
              />
              {looped ? "LOOP / FRAME 1" : active.label}
            </span>
            <span className="mono text-[11px] font-medium text-gold">{fmt(t)}</span>
          </div>

          <div className="absolute inset-x-0 bottom-0 px-4 pb-4">
            <div className="flex items-end justify-between mb-2">
              <span className="label text-mute">SHOT 001</span>
              <span className="mono text-[10px] text-bone/70">
                {t.toFixed(1)}<span className="text-mute"> / 20.0 s</span>
              </span>
            </div>
            <div className="relative h-[3px] w-full bg-bone/15">
              <div
                className="absolute inset-y-0 left-0 bg-gold"
                style={{ width: `${(t / 20) * 100}%` }}
              />
              <span
                className="absolute top-1/2 h-2.5 w-px -translate-y-1/2 bg-goldhi"
                style={{ left: `${(t / 20) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* segment scrubber */}
        <div className="mt-2.5 flex w-full gap-px">
          {SEGS.map((s) => {
            const on = active.id === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() =>
                  document.getElementById(s.id)?.scrollIntoView({ block: "center" })
                }
                title={`Перейти к ${s.label} · ${s.from}–${s.to} s`}
                className={`group relative h-7 min-w-0 overflow-hidden border-t transition-colors ${
                  on ? "border-gold bg-gold/10" : "border-gold/20 bg-ink hover:bg-ink2"
                }`}
                style={{
                  flexGrow: s.to - s.from,
                  flexBasis: 0,
                  minWidth: s.to - s.from < 1 ? 26 : 0,
                }}
              >
                <span
                  className={`label absolute inset-0 flex items-center justify-center transition-colors ${
                    on ? "text-gold" : "text-mute group-hover:text-bone"
                  }`}
                  style={{ fontSize: s.to - s.from < 1 ? 8 : 9, letterSpacing: "0.12em" }}
                >
                  {s.to - s.from < 1 ? "ХУК" : s.label.replace("БИТ ", "")}
                </span>
              </button>
            );
          })}
        </div>
        <p className="hint mt-2 text-right text-mute/85">
          {looped ? "последние 2 s = кадр 1" : "клик по сегменту — переход к биту"}
        </p>
      </div>
    </div>
  );
}
