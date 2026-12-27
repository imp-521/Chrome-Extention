import { AiOutlineOpenAI } from "react-icons/ai";
import {
  SiGooglegemini,
  SiClaude,
  SiGithubcopilot,
  SiPerplexity,
  SiDeepseek,
} from "react-icons/si";



export type SettingsTab =
  | "appearance"
  | "focusAndReminders"
  | "songPlayer"
  | "shortcuts"
  | "Visibility"
  | "importantTabs";


  export type Wallpaper = {
  type: "image" | "video";
  dataUrl: string;
  name: string;
};

export type UITheme = {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  preview: string[];
  beta?: boolean;
};

export type WidgetVisibilityState = {
  focus: boolean;
  water: boolean;
  song: boolean;
  todo: boolean;
  "important-tabs": boolean;
  "time-boxing": boolean;
  streak: boolean;
};

export type TabLink = {
  id: number;
  name: string;
  url: string;
};

export type TabBundle = {
  id: number;
  name: string;
  icon: string;
  links: TabLink[];
};

export const DEFAULT_BUNDLES: TabBundle[] = [
  { id: 1, name: "Study", icon: "📚", links: [] },
  { id: 2, name: "AI Engineering", icon: "🤖", links: [] },
  { id: 3, name: "DSA (LeetCode & CP)", icon: "💻", links: [] },
  { id: 4, name: "News", icon: "📰", links: [] },
];

import type { IconType } from "react-icons";

export type Shortcut = {
  id: number;
  name: string;
  url: string;
  icon: string | null;
};

export const DEFAULT_SHORTCUTS: Shortcut[] = [
  {
    id: 1,
    name: "ChatGPT",
    url: "https://chatgpt.com/",
    icon: "chatgpt",
  },
  {
    id: 2,
    name: "Gemini",
    url: "https://gemini.google.com/",
    icon: "gemini",
  },
  {
    id: 3,
    name: "Claude",
    url: "https://claude.ai/",
    icon: "claude",
  },
  {
    id: 4,
    name: "Copilot",
    url: "https://copilot.microsoft.com/",
    icon: "copilot",
  },
  {
    id: 5,
    name: "Perplexity",
    url: "https://www.perplexity.ai/",
    icon: "perplexity",
  },
  {
    id: 6,
    name: "DeepSeek",
    url: "https://chat.deepseek.com/",
    icon: "deepseek",
  },
];

export type Station = {
  id: number;
  name: string;
  url: string;
  provider: string;
  gradient: string;
};

export const DEFAULT_STATIONS: Station[] = [
  {
    id: 1,
    name: "Lofi Study Lounge 24/7",
    url: "https://stream.zeno.fm/f3wvbbqmdg8uv",
    provider: "Zeno Live Stream",
    gradient: "from-blue-900/60 via-cyan-950/50 to-slate-900/70",
  },
  {
    id: 2,
    name: "Lofi Hip Hop Radio 24/7",
    url: "https://lofi.stream.laut.fm/lofi",
    provider: "Laut FM Stream",
    gradient: "from-purple-900/60 via-indigo-900/50 to-slate-900/70",
  },
  {
    id: 3,
    name: "Chillhop Radio & Lofi Beats",
    url: "https://streams.fluxfm.de/chillhop/mp3-320/stream.fluxfm.de/",
    provider: "Flux FM Stream",
    gradient: "from-amber-900/60 via-orange-950/50 to-slate-950/70",
  },
  {
    id: 4,
    name: "Cozy Ambient Rain Lofi",
    url: "https://stream.zeno.fm/0r0xa792kwzuv",
    provider: "Zeno Live Stream",
    gradient: "from-emerald-950/60 via-slate-900/60 to-purple-950/70",
  },
  {
    id: 5,
    name: "New Lofi Station",
    url: "https://stream.zeno.fm/7c8bh802kwzuv",
    provider: "Zeno Live Stream",
    gradient: "from-pink-900/60 via-purple-950/50 to-slate-900/70",
  },
];

export type ToneType = "focus" | "rest";

export type ToneSettings = {
  audioEnabled: boolean;
  selectedTones: Record<ToneType, File | null>;
};

export type PomodoroSettings = {
  focusDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  longBreakInterval: number;
  autoStartBreaks: boolean;
  autoStartFocus: boolean;
};

export const DEFAULT_POMODORO_SETTINGS: PomodoroSettings = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartFocus: false,
};