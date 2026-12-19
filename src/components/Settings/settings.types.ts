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
  icon: IconType | string | null;
};

export const DEFAULT_SHORTCUTS: Shortcut[] = [
  {
    id: 1,
    name: "ChatGPT",
    url: "https://chatgpt.com/",
    icon: AiOutlineOpenAI,
  },
  {
    id: 2,
    name: "Gemini",
    url: "https://gemini.google.com/",
    icon: SiGooglegemini,
  },
  {
    id: 3,
    name: "Claude",
    url: "https://claude.ai/",
    icon: SiClaude,
  },
  {
    id: 4,
    name: "Copilot",
    url: "https://copilot.microsoft.com/",
    icon: SiGithubcopilot,
  },
  {
    id: 5,
    name: "Perplexity",
    url: "https://www.perplexity.ai/",
    icon: SiPerplexity,
  },
  {
    id: 6,
    name: "DeepSeek",
    url: "https://chat.deepseek.com/",
    icon: SiDeepseek,
  },
];