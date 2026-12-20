import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa";
import { GiFlowerPot } from "react-icons/gi";
import {
  SiYoutube,
  SiInstagram,
  SiWhatsapp,
  SiTelegram,
  SiFacebook,
  SiDiscord,
} from "react-icons/si";
import {
  FiSun,
  FiMoon,
  FiStar,
  FiZap,
  FiCloud,
  FiAperture,
  FiSmartphone,
  FiMonitor,
  FiWatch,
  FiHeadphones,
  FiBookOpen,
  FiCpu,
  FiFileText,
  FiActivity,
  FiTarget,
} from "react-icons/fi";

import { AiOutlineOpenAI } from "react-icons/ai";
import {
  SiGooglegemini,
  SiClaude,
  SiGithubcopilot,
  SiPerplexity,
  SiDeepseek,
} from "react-icons/si";
import { SiX, SiHuggingface, SiSuno, SiElevenlabs } from "react-icons/si";

export const brandIcons: Record<string, IconType> = {
  // Nature
  sun: FiSun,
  moon: FiMoon,
  star: FiStar,
  zap: FiZap,
  cloud: FiCloud,
  flower: GiFlowerPot,
  aperture: FiAperture,

  // Objects
  smartphone: FiSmartphone,
  monitor: FiMonitor,
  watch: FiWatch,
  headphones: FiHeadphones,
  "book-open": FiBookOpen,
  cpu: FiCpu,
  "file-text": FiFileText,

  // Activities
  activity: FiActivity,
  target: FiTarget,

  // Social
  youtube: SiYoutube,
  instagram: SiInstagram,
  whatsapp: SiWhatsapp,
  telegram: SiTelegram,
  facebook: SiFacebook,
  discord: SiDiscord,
  linkedin: FaLinkedin,

  // AI Tools
  chatgpt: AiOutlineOpenAI,
  gemini: SiGooglegemini,
  claude: SiClaude,
  copilot: SiGithubcopilot,
  perplexity: SiPerplexity,
  deepseek: SiDeepseek,
  grok: SiX,
  huggingface: SiHuggingface,
  suno: SiSuno,
  elevenlabs: SiElevenlabs,
};
