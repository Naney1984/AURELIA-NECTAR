import React, { useState } from "react";
import { BEATS } from "./data";

export function App() {
  const [activeBeat, setActiveBeat] = useState(0);
  const [tab, setTab] = useState<"video" | "bottle">("video");

  const beat = BEATS[activeBeat] || BEATS[0];

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100 selection:bg-amber-400 selection:text-black">
      {/* Верхняя полоса */}
      <header className="border-b border-white/10 bg-black/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_#fbbf24]" />
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-white">
              SYNTHEZ · AI MOTION STUDIO
            </span>
          </div>
          <a
            href="#order"
            className="rounded-full bg-amber-400 px-5 py-2 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-amber-300"
          >
            Заказать ролик
          </a>
        </div>
      </header>

      {/* Главный экран: Оффер слева + Видео справа */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-12 lg:grid-cols-12 lg:items-center">
        {/* Левая колонка */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-medium text-amber-300">
            Кейс для парфюмерии, косметики и маркетплейсов (WB / Ozon)
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.08]">
            Рекламные CGI-ролики уровня{" "}
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-600 bg-clip-text text-transparent">
              люксовых брендов
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Создаём гиперреалистичную 3D-анимацию и видеообложки для вашего товара:
            жидкое золото, шёлк, стекло и саунд-дизайн под ключ за 24 часа — без дорогой
            студийной съёмки.
          </p>

          {/* Интерактивный разбор сцен кейса */}
          <div className="rounded-2xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Сценарий кейса «AURELIA NECTAR»
              </span>
              <span className="font-mono text-xs text-zinc-500">{beat.t}</span>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              {BEATS.slice(0, 4).map((b, i) => (
                <button
                  key={b.id}
                  onClick={() => setActiveBeat(i)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    activeBeat === i
                      ? "bg-amber-400 text-black font-semibold"
                      : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {i + 1}. {b.title.split("—")[0]}
                </button>
              ))}
            </div>

            <h3 className="text-lg font-bold text-white">{beat.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">{beat.subject}</p>
          </div>

          {/* Кнопки действия */}
          <div id="order" className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="https://t.me"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 px-7 py-4 text-sm font-bold text-black shadow-lg shadow-amber-500/20 transition hover:brightness-110"
            >
              Обсудить ролик для вашего товара →
            </a>
            <div className="text-xs text-zinc-500">
              Формат 9:16 (Reels, Shorts, WB, Ozon) · Готовый звук
            </div>
          </div>
        </div>

        {/* Правая колонка: Вертикальный плеер 9:16 */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[340px] rounded-[2rem] border border-amber-500/30 bg-zinc-950 p-4 shadow-[0_0_60px_rgba(245,158,11,0.12)]">
            {/* Переключатель */}
            <div className="mb-3 grid grid-cols-2 gap-1.5 rounded-xl bg-zinc-900 p-1">
              <button
                onClick={() => setTab("video")}
                className={`rounded-lg py-2 text-xs font-semibold transition ${
                  tab === "video"
                    ? "bg-amber-400 text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Видео со звуком
              </button>
              <button
                onClick={() => setTab("bottle")}
                className={`rounded-lg py-2 text-xs font-semibold transition ${
                  tab === "bottle"
                    ? "bg-amber-400 text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Концепт продукта
              </button>
            </div>

            {/* Экран 9:16 */}
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-black border border-white/10">
              {tab === "video" ? (
                <video
                  src="./promo.mp4"
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src="./perfume.png"
                  alt="Концепт флакона AURELIA NECTAR"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
