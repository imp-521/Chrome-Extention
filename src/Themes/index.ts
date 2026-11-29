
import { UITheme } from "../components/Settings/settings.types";

export const UI_THEMES: UITheme[] = [
  {
    id: "default",
    name: "Default Glass",
    description:
      "Sleek glassmorphism backdrop with modern typography & clean cards",
    icon: "ri-sparkling-2-fill",
    image: "/default-wallpaper.jpg",
    preview: ["#7DD3FC", "#0EA5E9", "#0369A1", "#0C4A6E"],
  },
  {
    id: "manga",
    name: "Manga Style",
    description: "Black & white comic book layout, ink-bordered panels & speed-line styling",
    icon: "ri-book-2-line",
    image: "/manga-wallpaper.jpg",
    preview: ["#FFFFFF", "#CCCCCC", "#666666", "#111111"],
  },
  
];
