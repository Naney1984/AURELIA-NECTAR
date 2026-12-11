import { useState } from "react";

export function CopyButton({ text, label = "СКОПИРОВАТЬ" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* noop */
      }
      document.body.removeChild(ta);
    }
    setDone(true);
    window.setTimeout(() => setDone(false), 1800);
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={`label border px-3.5 py-2 transition-colors ${
        done
          ? "border-gold bg-gold text-void"
          : "border-gold/35 text-gold hover:bg-gold hover:text-void"
      }`}
    >
      {done ? "СКОПИРОВАНО ✓" : label}
    </button>
  );
}

export default function PromptPanel({
  index,
  title,
  hint,
  text,
}: {
  index: string;
  title: string;
  hint: string;
  text: string;
}) {
  const lines = text.split("\n");
  return (
    <div className="border border-gold/20 bg-ink/60">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 bg-ink px-4 py-3 sm:px-5">
        <div className="flex items-baseline gap-3">
          <span className="label text-gold">{index}</span>
          <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.16em] text-bone">
            {title}
          </h3>
        </div>
        <CopyButton text={text} />
      </div>

      <div className="max-h-[340px] overflow-auto px-2 py-3 sm:px-3">
        <pre className="mono text-[11.5px] leading-[1.85] text-bone/85 sm:text-[12.5px]">
          {lines.map((l, i) => (
            <div key={i} className="flex gap-3 px-1.5 hover:bg-gold/[0.06]">
              <span className="w-6 flex-none select-none text-right text-gold/40">{i + 1}</span>
              <span className="whitespace-pre-wrap break-words">{l || " "}</span>
            </div>
          ))}
        </pre>
      </div>

      <div className="border-t border-gold/20 px-4 py-2.5 sm:px-5">
        <p className="hint text-mute">{hint}</p>
      </div>
    </div>
  );
}
