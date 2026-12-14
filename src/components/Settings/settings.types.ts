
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