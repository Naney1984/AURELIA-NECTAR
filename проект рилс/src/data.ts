export const PROMPT = `Commercial luxury perfume bottle animation, vertical 9:16, 1080x1920, SINGLE CONTINUOUS SHOT, no cuts, no scene changes, no time jumps.
SUBJECT & ARC — ONE continuous object, clean coherent topology throughout, intentional controlled morphs with stable silhouettes at every stage, three rhythmic beats:
beat 1 (0–3s): crumpled warm-gold silk filling the frame unfolds into a flawless clear glass sphere;
beat 2 (3–7s): the sphere becomes a slow swirl of liquid amber honey rising toward the lens;
beat 3 (7–10s): liquid gold wraps around and morphs into a heavy faceted crystal glass perfume bottle (AURELIA NECTAR) filled with glowing amber perfume, topped with a brushed-gold geometric cap on a dark reflective obsidian surface.
HOOK (0.0–0.5s): instant burst of motion — a single molten-gold droplet slams into the silk; its own micro-particles fly toward camera with subtle motion blur. Impact in the very first frame, no slow build-up.
CAMERA: one unbroken gimbal move — 15cm dolly-in on beat 1, smooth 30° orbital arc on beat 2, gentle settle on the hero perfume bottle on beat 3. 35mm, f/1.8, shallow DOF, crisp high-shutter 120fps feel on the impact only (0–0.5s), then fluid continuous motion; subject always razor-sharp, stable horizon, natural parallax.
LIGHT: black seamless background, single hard neutral key + warm-gold rim, volumetric haze, crisp specular highlights on crystal facets, suspended golden dust catching the light, subtle anamorphic flare.
STYLE: hyper-realistic CGI, Apple-product-ad aesthetic, ultra-clean, warm-neutral cinematic grade with gold accents, 4K crisp, no grain.`;

export const NEGATIVE = `no text, no distorted letters, no watermark, no subtitles, no hands, no faces,
no extra objects beyond the single morphing subject and its particles,
no cuts, no scene changes, no time jumps,
no uncontrolled smearing, no half-formed geometry, no warping, no flicker, no jitter,
no motion blur on the main subject, no distorted reflections, no plastic CGI look,
no oversaturation, no low-res, no grain`;

export type Beat = {
  id: string;
  t: string;
  range: [number, number];
  title: string;
  subject: string;
  camera: string;
  light: string;
  tag: string;
};

export const BEATS: Beat[] = [
  {
    id: "hook",
    t: "00:00.0 — 00:00.5",
    range: [0, 0.5],
    title: "Хук — удар жидкого золота",
    tag: "HOOK / 120 fps",
    subject:
      "Раскалённая золотая капля врезается в смятый тёплый шёлк в первом же кадре. Микро-частицы золота разлетаются в объектив — мгновенный захват внимания зрителя в ленте Reels/Shorts.",
    camera: "Съёмка в движении с 0.0s. Высокая затворная скорость на ударе, далее плавный 120 fps feel.",
    light: "Жёсткий нейтральный ключ + тёплый золотой контровой, вспышка блика на ударе.",
  },
  {
    id: "beat-1",
    t: "00:00.5 — 00:03.5",
    range: [0.5, 3.5],
    title: "Бит 1 — шёлк → хрустальная сфера",
    tag: "DOLLY-IN 15 CM",
    subject:
      "Смятый золотой шёлк разворачивается в безупречную прозрачную сферу. Чистая топология и контролируемый морфинг задают эстетику премиального парфюмерного дома.",
    camera: "Непрерывный gimbal-наезд (dolly-in) на 15 см. Оптика 35mm, f/1.8, малая глубина резкости.",
    light: "Единый жёсткий ключ, золотой rim по контуру сферы, лёгкая объёмная дымка.",
  },
  {
    id: "beat-2",
    t: "00:03.5 — 00:07.0",
    range: [3.5, 7.0],
    title: "Бит 2 — сфера → янтарный нектар",
    tag: "ORBIT 30°",
    subject:
      "Сфера превращается в тягучий водоворот жидкого янтарного мёда — визуальная метафора главных нот аромата AURELIA NECTAR. Вязкость и преломление света физически достоверны.",
    camera: "Плавная орбитальная дуга на 30°, естественный параллакс, фокус строго на текстуре нектара.",
    light: "Контровой свет просвечивает сквозь янтарную жидкость, кристаллические спекулярные блики.",
  },
  {
    id: "beat-3",
    t: "00:07.0 — 00:10.0",
    range: [7.0, 10.0],
    title: "Бит 3 — явление флакона AURELIA NECTAR",
    tag: "HERO PRODUCT SHOT",
    subject:
      "Струя жидкого золота оборачивается вокруг кристалла, проявляя тяжёлый гранёный флакон с матовой золотой крышкой на зеркальном чёрном обсидиане.",
    camera: "Мягкая стабилизация на продукте (Hero Shot), идеально под логотип или оффер бренда.",
    light: "Чёткие студийные блики на гранях хрусталя и шлифованном золоте крышки.",
  },
  {
    id: "loop",
    t: "10.0 s — PACKSHOT",
    range: [10.0, 12.0],
    title: "Финальный кадр для рекламы",
    tag: "READY FOR ADS",
    subject:
      "Чистый продуктовый кадр без визуального шума: готов для наложения типографики, кнопки перехода в карточку товара (WB / Ozon / Золотое Яблоко) или таргетированной рекламы.",
    camera: "Стабильный горизонт, лёгкое парение золотой пыли в луче света.",
    light: "Идеальный контраст золотого флакона на глубоком чёрном фоне.",
  },
];

export type Tool = {
  name: string;
  status: string;
  field: string;
  duration: string;
  note: string;
  level: "best" | "ok" | "warn";
};

export const TOOLS: Tool[] = [
  {
    name: "Этап 1 · Генерация материи (PixVerse / Kling)",
    status: "выполнено · 9:16",
    field: "Text to Video + AI Sound Effects",
    duration: "5–10 s · 1080p",
    note: "Сгенерирована базовая физика удара капли, волны золотого шёлка и трансформации в жидкий янтарный мёд с объёмным саунд-дизайном.",
    level: "best",
  },
  {
    name: "Этап 2 · Концепт-рендер флакона",
    status: "выполнено · 9:16",
    field: "Studio Product Generation",
    duration: "High-Res Still",
    note: "Создан эталонный кадр гранёного хрустального флакона AURELIA NECTAR на чёрном обсидиане с золотой драпировкой шёлка.",
    level: "best",
  },
  {
    name: "Этап 3 · Морфинг в товар (Image-to-Video)",
    status: "готово к рендеру",
    field: "First / Last Frame Control",
    duration: "5 s · бесшовная склейка",
    note: "Финальный кадр первого ролика соединяется с рендером флакона через привязку первого и последнего кадра для 100% точности формы продукта.",
    level: "ok",
  },
];

export const SPECS: { k: string; v: string; d: string }[] = [
  { k: "ПРОДУКТ", v: "AURELIA NECTAR — нишевый парфюм (концепт-кейс)", d: "Демонстрация превращения текстур (шёлк, золото, мёд) в реальный товар бренда." },
  { k: "ФОРМАТ", v: "1080 × 1920 · 9:16 · Reels / Shorts / Маркетплейсы", d: "Вертикальный полноэкранный формат с безопасными зонами под интерфейс соцсетей." },
  { k: "ОПТИКА", v: "35 mm · f/1.8 · малая ГРИП · 120 fps на старте", d: "Кинематографическое размытие фона при бритвенной резкости на гранях флакона." },
  { k: "СВЕТ", v: "Чёрный бесшовный фон · жёсткий ключ · золотой rim", d: "Подчёркивает прозрачность хрусталя, глубину янтарной жидкости и фактуру шёлка." },
  { k: "СТИЛЬ", v: "Hyper-realistic CGI · эстетика рекламы Apple", d: "Премиальный минимализм без дешёвого пластикового блеска и визуального мусора." },
  { k: "ЗВУК", v: "Синхронизированный AI-саунд-дизайн", d: "Тактильный звук удара капли, шелест шёлка и глубокий низкочастотный гул." },
];
