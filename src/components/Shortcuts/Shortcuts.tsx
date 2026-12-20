import { aiButtons } from '@/data'
import React from 'react'
import { AiOutlineOpenAI } from "react-icons/ai";
import type { Shortcut } from "@/src/components/Settings/settings.types";
import {
  SiGooglegemini,
  SiClaude,
  SiGithubcopilot,
  SiPerplexity,
  SiDeepseek,
} from 'react-icons/si';

type ShortcutsProps = {
  shortcuts: Shortcut[];
};

const shortcutIcons = {
  chatgpt: AiOutlineOpenAI,
  gemini: SiGooglegemini,
  claude: SiClaude,
  copilot: SiGithubcopilot,
  perplexity: SiPerplexity,
  deepseek: SiDeepseek,
};

const Shortcuts = ({ shortcuts }: ShortcutsProps) => {
  return (
    <div className="absolute right-5 top-1/2 -translate-y-1/2 flex gap-4 flex-col">
      {shortcuts.map((shortcut) => {
        return (
          <div key={shortcut.id}>
            <a
              href={shortcut.url}
              target="_blank"
              rel="noopener noreferrer"
              title={shortcut.name}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/20 text-white figma-glass-static"
            >
            </a>
          </div>
        );
      })}
    </div>
  );
};

export default Shortcuts