import { hashString } from "./hash";

export type LeverageScore = number;

export type YoutubeStructure = {
  title: string;
  segments: { range: string; label: string; body: string }[];
  meta: string;
  leverage: LeverageScore;
};

export type TelegramPost = {
  headline: string;
  body: string[];
  cta: string;
  meta: string;
  leverage: LeverageScore;
};

export type Hook = {
  index: number;
  text: string;
};

export type HooksDeck = {
  hooks: Hook[];
  meta: string;
  leverage: LeverageScore;
};

export type ContentSystem = {
  youtube: YoutubeStructure;
  telegram: TelegramPost;
  hooksDeck: HooksDeck;
  meta: { core: string; angle: string; seed: number };
};

const STOP_WORDS = new Set([
  "как",
  "что",
  "это",
  "про",
  "и",
  "или",
  "в",
  "на",
  "с",
  "о",
  "об",
  "у",
  "за",
  "по",
  "из",
  "к",
  "от",
  "до",
  "для",
  "же",
  "ли",
  "бы",
  "не",
  "ни",
  "но",
  "а",
  "the",
  "a",
  "an",
  "of",
  "in",
  "on",
  "to",
  "and",
  "or",
  "is",
  "are",
]);

const ANGLES = [
  "контр-нарратив",
  "системный разбор",
  "практический гайд",
  "провокационный взгляд",
];

function extractCore(idea: string): string {
  const cleaned = idea
    .replace(/[«»"'.,!?;:()[\]{}—–-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const tokens = cleaned.split(" ").filter((w) => {
    if (!w) return false;
    if (w.length < 2) return false;
    if (STOP_WORDS.has(w.toLowerCase())) return false;
    return true;
  });
  if (tokens.length === 0) return cleaned || "эта идея";
  const slice = tokens.slice(0, Math.min(6, Math.max(2, Math.ceil(tokens.length / 3))));
  return slice.join(" ");
}

function capFirst(s: string): string {
  if (!s) return s;
  return s[0].toUpperCase() + s.slice(1);
}

function lev(seed: number, offset: number): number {
  return 60 + ((seed + offset) % 39);
}

export function generateContentSystem(rawIdea: string): ContentSystem {
  const idea = rawIdea.trim();
  const seed = hashString(idea || "seed");
  const core = extractCore(idea);
  const Core = capFirst(core);
  const angle = ANGLES[seed % ANGLES.length];

  const youtube: YoutubeStructure = {
    title: `${Core} — то, что ломает старую модель`,
    segments: [
      {
        range: "0:00–0:08",
        label: "Хук",
        body: `Одно сильное утверждение про ${core} — без оправданий и контекста. Камера прямо в глаза.`,
      },
      {
        range: "0:08–0:35",
        label: "Контекст",
        body: `Почему ${core} становится важным именно сейчас. Сжатый таймлайн сдвига, 2–3 факта-крючка.`,
      },
      {
        range: "0:35–2:15",
        label: "Аргумент 1",
        body: `Разбор механики: как ${core} работает на уровне системы. Один наглядный пример вместо абстракции.`,
      },
      {
        range: "2:15–4:00",
        label: "Аргумент 2",
        body: `Системные следствия: что ломается, что появляется, кто проигрывает. Открытие угла «${angle}».`,
      },
      {
        range: "4:00–5:30",
        label: "Кейс",
        body: `Демонстрация — конкретный сценарий, где ${core} меняет исход. Цифры, экраны, ощутимый результат.`,
      },
      {
        range: "5:30–7:00",
        label: "Вывод + CTA",
        body: `Финальная рамка: «${Core} — это не функция, это новая операционная логика». Призыв подписаться + продолжение в Telegram.`,
      },
    ],
    meta: "≈ 7 min видео",
    leverage: lev(seed, 7),
  };

  const telegram: TelegramPost = {
    headline: `${Core}: то, чего пока не видит рынок`,
    body: [
      `Большинство всё ещё обсуждает ${core} в старых терминах — как фичу, как тренд, как «ещё одну штуку». Это и есть слепое пятно.`,
      `На уровне системы ${core} — это сдвиг операционной модели. Угол «${angle}» делает это видимым: меняется не интерфейс, меняется само распределение усилий между человеком и машиной.`,
      `Если относиться к ${core} как к новой инфраструктуре, а не как к надстройке, картинка собирается за минуту. Дальше — вопрос скорости перестройки.`,
    ],
    cta: `→ Развернуть это в полноценный нарратив в следующем эфире`,
    meta: "≈ 38 сек чтения",
    leverage: lev(seed, 23),
  };

  const hooksDeck: HooksDeck = {
    hooks: [
      {
        index: 1,
        text: `Если у тебя есть ${core} — ты уже выиграл, но пока этого не видишь.`,
      },
      {
        index: 2,
        text: `Никто не говорит правду про ${core}. Сейчас скажу.`,
      },
      {
        index: 3,
        text: `${Core} — это не тренд. Это новая операционная система.`,
      },
      {
        index: 4,
        text: `За 30 секунд покажу, почему ${core} меняет правила.`,
      },
      {
        index: 5,
        text: `Ты думаешь, ${core} — это сложно. Сейчас разберём за минуту.`,
      },
    ],
    meta: "5 × 15–25 сек",
    leverage: lev(seed, 41),
  };

  return {
    youtube,
    telegram,
    hooksDeck,
    meta: { core: Core, angle, seed },
  };
}

export function youtubeAsText(y: YoutubeStructure): string {
  const lines = [
    `Заголовок: ${y.title}`,
    "",
    ...y.segments.map((s) => `${s.range}  ${s.label}\n${s.body}`),
  ];
  return lines.join("\n\n");
}

export function telegramAsText(t: TelegramPost): string {
  return [`**${t.headline}**`, "", ...t.body, "", t.cta].join("\n\n");
}

export function hooksAsText(h: HooksDeck): string {
  return h.hooks.map((hk) => `${hk.index}. ${hk.text}`).join("\n");
}
