import FrameRail from "./components/FrameRail";
import PromptPanel, { CopyButton } from "./components/PromptPanel";
import { BEATS, NEGATIVE, PROMPT, SPECS, TOOLS } from "./data";
import { FRAMES } from "./frames";

const META = [
  "1080 × 1920",
  "9:16",
  "20.0 s",
  "35 mm · f/1.8",
  "120 fps на ударе",
  "1 шот · без склеек",
  "loop 2 s",
];

const STEPS = [
  {
    n: "01",
    t: "00:00 — 00:07",
    w: "35%",
    d: "Хук + шёлк → сфера. Первый вызов: 7 s, даолли-ин 15 cm. Последний кадр куска — стартовый кадр следующего.",
  },
  {
    n: "02",
    t: "00:07 — 00:14",
    w: "35%",
    d: "Сфера → мёд, орбита 30°. Extend или last-frame: тот же свет, та же скорость, никакого повторного вступления.",
  },
  {
    n: "03",
    t: "00:14 — 00:20",
    w: "30%",
    d: "Мёд → лента → шёлк + посадка в кадр 1. Отдайте первый кадр всего шота как стартовое изображение — шов исчезнет.",
  },
];

function SectionHead({
  index,
  kicker,
  serif,
  grotesk,
  lead,
}: {
  index: string;
  kicker: string;
  serif: string;
  grotesk?: string;
  lead?: string;
}) {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="flex items-center gap-4">
        <span className="label text-gold">{index}</span>
        <span className="label text-mute">{kicker}</span>
        <span className="h-px flex-1 bg-gold/20" />
      </div>
      <h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2rem,5.2vw,3.6rem)] leading-[1.02] text-bone">
        {serif}
        {grotesk && (
          <span className="ml-3 inline-block align-middle font-sans text-[clamp(0.95rem,2.1vw,1.5rem)] font-extrabold uppercase tracking-[-0.01em] text-gold">
            {grotesk}
          </span>
        )}
      </h2>
      {lead && (
        <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.7] text-mute sm:text-[16.5px]">
          {lead}
        </p>
      )}
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-void text-bone">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <header className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={FRAMES.impact}
            alt="Кадр 00:00.0 — золотая капля врезается в смятый шёлк"
            className="h-full w-full object-cover object-[50%_58%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,11,.86) 0%, rgba(10,10,11,.42) 38%, rgba(10,10,11,.72) 74%, #0a0a0b 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(10,10,11,.84) 0%, rgba(10,10,11,.46) 48%, rgba(10,10,11,.08) 100%)",
            }}
          />
        </div>

        <div className="mx-auto flex min-h-[88svh] w-full max-w-[1400px] flex-col justify-between gap-10 px-5 pb-10 pt-7 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 pb-4">
            <span className="label text-gold">ЛИСТ 001 · SHOT SHEET</span>
            <span className="label text-mute">промпт → видео · ru</span>
          </div>

          <div>
            <p className="label text-mute">
              вертикальный · <span className="text-gold">9:16</span> · один непрерывный шот
            </p>
            <h1 className="mt-4">
              <span className="block font-display text-[clamp(2.8rem,10vw,7.5rem)] italic leading-[0.94] text-bone">
                Двадцать секунд
              </span>
              <span className="mt-1 block font-sans text-[clamp(1.6rem,5.6vw,4.1rem)] font-extrabold uppercase leading-[1] tracking-[-0.03em] text-gold">
                одного кадра
              </span>
            </h1>

            <p className="mt-6 max-w-[54ch] text-[15.5px] leading-[1.7] text-bone/80 sm:text-[17.5px]">
              Промпт готов — осталось вставить его в нужное поле. Ниже: полный текст дословно,
              разбивка на биты по таймкодам и прямой ответ,{" "}
              <em className="font-display not-italic text-goldhi">куда именно</em> его вставлять,
              при какой длительности — и почему Sora сюда уже не подходит.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <CopyButton text={PROMPT} label="СКОПИРОВАТЬ ПРОМПТ" />
              <a
                href="#insert"
                className="label border border-bone/25 px-3.5 py-2 text-bone transition-colors hover:border-gold hover:text-gold"
              >
                КУДА ВСТАВИТЬ ↓
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-gold/20 pt-4">
            {META.map((m, i) => (
              <span key={m} className="flex items-center gap-5">
                {i > 0 && <span className="hidden h-3 w-px bg-gold/25 sm:block" />}
                <span className="mono text-[11px] tracking-[0.1em] text-mute uppercase sm:text-[12px]">
                  {m}
                </span>
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ── FILM: таймлайн + липкий монитор ──────────────────── */}
      <main
        id="film"
        className="mx-auto w-full max-w-[1400px] px-5 pb-4 pt-14 sm:px-8 sm:pt-20 lg:px-12"
      >
        {/* ── прямой ответ ── */}
        <div className="mb-12 border border-gold/30 bg-gold/[0.05] px-5 py-6 sm:mb-14 sm:px-7 sm:py-7">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="label text-gold">короткий ответ</span>
            <span className="label text-mute">куда вставить</span>
          </div>
          <p className="mt-4 max-w-[74ch] text-[16px] leading-[1.62] text-bone sm:text-[18.5px]">
            В поле <strong className="font-semibold text-goldhi">Text to Video</strong> — целиком,
            по-английски, без сокращений. Ограничения «no…» — в отдельное поле{" "}
            <span className="mono text-goldhi">Negative prompt</span>, где оно есть. Настройки:{" "}
            <span className="mono text-gold">9:16</span>,{" "}
            <span className="mono text-gold">20 s</span>, один клип, без режима multi-shot.
          </p>
          <p className="mt-4 max-w-[74ch] text-[15px] leading-[1.62] text-bone/70 sm:text-[16px]">
            За один вызов на 20 секунд сегодня берутся <strong className="font-semibold text-bone">Kling 4.0</strong> и{" "}
            <strong className="font-semibold text-bone">Seedance 2.5</strong>. Veo 3.1 и Runway
            придётся склеивать из кусков, а <span className="text-mute">Sora отключён</span> —
            подробности ниже.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
          <aside className="order-first lg:order-last lg:sticky lg:top-6 lg:self-start">
            <FrameRail regionId="film" />
          </aside>

          <div className="min-w-0">
            <SectionHead
              index="01"
              kicker="таймлайн · три бита"
              serif="Что происходит"
              grotesk="по секундам"
              lead="Один объект, одна топология, контролируемые морфинги. Силуэт стабилен на каждой стадии — иначе кадр рассыпется."
            />

            <div className="border-b border-gold/15">
              {BEATS.map((b) => (
                <article
                  key={b.id}
                  id={b.id}
                  className="grid scroll-mt-6 gap-x-8 gap-y-4 border-t border-gold/15 px-1 py-7 transition-colors hover:bg-gold/[0.04] sm:grid-cols-[142px_minmax(0,1fr)]"
                >
                  <div>
                    <div className="mono text-[13px] font-medium leading-tight text-gold">
                      {b.t}
                    </div>
                    <div className="label mt-2.5 text-mute">{b.tag}</div>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold uppercase tracking-[0.09em] text-bone sm:text-[17px]">
                      {b.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.68] text-bone/80 sm:text-[15.5px]">
                      {b.subject}
                    </p>
                    <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <dt className="label text-gold/85">камера</dt>
                        <dd className="mt-2 text-[13.5px] leading-[1.6] text-mute">{b.camera}</dd>
                      </div>
                      <div>
                        <dt className="label text-gold/85">свет</dt>
                        <dd className="mt-2 text-[13.5px] leading-[1.6] text-mute">{b.light}</dd>
                      </div>
                    </dl>
                  </div>
                </article>
              ))}
            </div>

            {/* ── ТЕХКАРТА ── */}
            <div className="mt-16">
              <SectionHead
                index="02"
                kicker="техкарта"
                serif="Камера, свет,"
                grotesk="ритм"
              />
              <div className="border-b border-gold/15">
                {SPECS.map((s) => (
                  <div
                    key={s.k}
                    className="grid gap-x-8 gap-y-2 border-t border-gold/15 py-5 sm:grid-cols-[142px_minmax(0,1fr)]"
                  >
                    <div className="label pt-1 text-gold">{s.k}</div>
                    <div className="min-w-0">
                      <p className="text-[15px] font-medium leading-[1.55] text-bone">{s.v}</p>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-mute">{s.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ── ПРОМПТ ───────────────────────────────────────────── */}
      <section id="prompt" className="mt-16 border-t border-gold/15 bg-[#0d0c0a] sm:mt-24">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <SectionHead
            index="03"
            kicker="промпт · вставить дословно"
            serif="Текст целиком,"
            grotesk="по-английски"
            lead="Ни одну часть не переписывайте под русский и не сокращайте: модели разбирают структуру (SUBJECT & ARC → CAMERA → LIGHT → STYLE → RHYTHM → CONSTRAINTS). Первый блок идёт в основное поле промпта."
          />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <PromptPanel
              index="A · MAIN"
              title="Основной промпт"
              hint="Вставлять в поле Prompt / Text to Video · английский оригинал · 24 строки"
              text={PROMPT}
            />
            <PromptPanel
              index="B · NEGATIVE"
              title="Негатив"
              hint="Только там, где есть отдельное поле Negative prompt (Kling, Seedance, Hailuo, Wan). В Veo и Runway такого поля нет — этот блок уже внутри основного текста."
              text={NEGATIVE}
            />
          </div>
        </div>
      </section>

      {/* ── КУДА ВСТАВИТЬ ────────────────────────────────────── */}
      <section id="insert" className="border-t border-gold/15">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
          <SectionHead
            index="04"
            kicker="куда вставить"
            serif="В поле Text-to-Video."
            grotesk="Целиком"
            lead="Один вызов на 20 секунд сегодня дают только Kling 4.0 и Seedance 2.5 — всё остальное придётся склеивать. Порядок ниже: сверху то, что сделает ваш шот одним куском."
          />

          <div className="border-b border-gold/15">
            {TOOLS.map((tool) => (
              <article
                key={tool.name}
                className="grid gap-x-8 gap-y-5 border-t border-gold/15 py-7 transition-colors hover:bg-gold/[0.04] lg:grid-cols-[250px_minmax(0,1fr)_230px]"
              >
                <div className="min-w-0">
                  <h3 className="text-[17px] font-extrabold uppercase leading-[1.15] tracking-[-0.01em] text-bone">
                    {tool.name}
                  </h3>
                  <div className="label mt-2.5 text-mute">{tool.status}</div>
                  <div
                    className={`label mt-3 inline-block border px-2 py-1.5 ${
                      tool.level === "best"
                        ? "border-gold bg-gold text-void"
                        : tool.level === "warn"
                          ? "border-bone/30 text-mute"
                          : "border-gold/40 text-gold"
                    }`}
                  >
                    {tool.level === "best"
                      ? "1 вызов · без склеек"
                      : tool.level === "warn"
                        ? "сервис закрыт"
                        : "склейка"}
                  </div>
                </div>

                <div className="min-w-0">
                  <div className="label text-gold/85">куда вставить</div>
                  <p className="mono mt-2 text-[13px] leading-[1.6] text-bone/90">{tool.field}</p>
                  <p className="mt-3.5 text-[14.5px] leading-[1.68] text-bone/75">{tool.note}</p>
                </div>

                <div className="min-w-0">
                  <div className="label text-gold/85">длительность</div>
                  <div className="mono mt-2 text-[13.5px] leading-[1.6] text-gold">
                    {tool.duration}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* ── СХЕМА РАЗБИВКИ ── */}
          <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
            <div>
              <SectionHead
                index="05"
                kicker="если максимум 10 секунд"
                serif="Три вызова —"
                grotesk="один шот"
                lead="Не нарезайте на сцены. Каждый кусок начинается с последнего кадра предыдущего, свет и скорость не меняются — тогда склейка читается как одно движение."
              />
              <div className="flex h-9 w-full overflow-hidden border border-gold/25">
                {STEPS.map((s, i) => (
                  <div
                    key={s.n}
                    className={`relative flex items-center justify-center border-gold/25 ${
                      i > 0 ? "border-l" : ""
                    } ${i === 0 ? "bg-gold/25" : i === 1 ? "bg-gold/15" : "bg-gold/[0.08]"}`}
                    style={{ width: s.w }}
                  >
                    <span className="mono text-[11px] tracking-[0.08em] text-goldhi">{s.t}</span>
                  </div>
                ))}
              </div>
              <div className="relative mt-2.5 h-4">
                <span className="label absolute left-0 top-0 text-mute">0 s</span>
                <span
                  className="label absolute top-0 -translate-x-1/2 text-mute"
                  style={{ left: "35%" }}
                >
                  7 s
                </span>
                <span
                  className="label absolute top-0 -translate-x-1/2 text-mute"
                  style={{ left: "70%" }}
                >
                  14 s
                </span>
                <span className="label absolute right-0 top-0 text-mute">20 s</span>
              </div>
            </div>

            <div className="border-b border-gold/15">
              {STEPS.map((s) => (
                <div
                  key={s.n}
                  className="grid gap-x-6 gap-y-2 border-t border-gold/15 py-5 sm:grid-cols-[64px_minmax(0,1fr)]"
                >
                  <div className="mono text-[13px] text-gold">{s.n}</div>
                  <div className="min-w-0">
                    <div className="mono text-[13px] text-bone">{s.t}</div>
                    <p className="mt-2 text-[14.5px] leading-[1.65] text-bone/75">{s.d}</p>
                  </div>
                </div>
              ))}
              <div className="border-t border-gold/15 py-5">
                <div className="label text-gold">петля</div>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-bone/75">
                  Последние 2 секунды совпадают с первым кадром. Где есть поле Start frame /
                  Keyframe — отдайте туда самый первый кадр шота, и луп замкнётся без единого
                  видимого шва. В Kling 4.0 можно задать до 10 keyframes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="relative overflow-hidden border-t border-gold/15 bg-[#0d0c0a]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-10 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="label text-gold">shot 001 · loop ready</div>
              <p className="mt-3 max-w-[46ch] font-display text-[clamp(1.3rem,3vw,2rem)] italic leading-[1.25] text-bone">
                Последний кадр совпадает с первым. Вставьте текст — и посмотрите на первые
                полсекунды.
              </p>
            </div>
            <div className="mono text-right text-[11px] leading-[1.9] tracking-[0.1em] text-mute uppercase">
              <div>1080 × 1920 · 9:16</div>
              <div>35 mm · f/1.8 · 120 fps</div>
              <div className="text-gold">20.0 s · 1 continuous shot</div>
            </div>
          </div>
          <div className="relative mt-8 h-px w-full overflow-hidden bg-gold/15">
            <span className="sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-gold to-transparent" />
          </div>
        </div>
      </footer>
    </div>
  );
}
