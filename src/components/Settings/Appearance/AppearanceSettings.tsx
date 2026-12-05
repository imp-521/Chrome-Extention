import WallpaperSettings from "./WallpaperSettings";
import ThemeSettings from "./ThemeSettings";
import TypographySettings from "./TypographySettings";
import { Wallpaper } from "../settings.types";
import AccentColorSettings from "./AccentColorSettings";
import FontSizeScaling from "./FontSizeScaling";

type AppearanceSettingsProps = {
  wallpaper: Wallpaper;
  onWallpaperPick: (fileOrWallpaper: File | Wallpaper) => void;
  onWallpaperReset: () => void;
  activeTheme: string;
  onThemeChange: (themeId: string) => void;
  themeColors: string[];
  onThemeColorsChange: (colors: string[]) => void;
  themeTextColorIndex: number;
  onThemeTextColorChange: (index: number) => void;
  activeFont: string;
  onFontChange: (font: string) => void;
};

const AppearanceSettings = ({
  wallpaper,
  onWallpaperPick,
  onWallpaperReset,
  activeTheme,
  onThemeChange,
  themeColors,
  onThemeColorsChange,
  themeTextColorIndex,
  onThemeTextColorChange,
  activeFont,
  onFontChange,
}: AppearanceSettingsProps) => {
  return (
    <div className="w-full flex flex-col">
      <div className="pb-5">
        <h3 className="font-bold">Appearance & Theme</h3>
      </div>
      <div className="flex flex-col gap-5">
        <div>
          <WallpaperSettings
            wallpaper={wallpaper}
            onWallpaperPick={onWallpaperPick}
            onWallpaperReset={onWallpaperReset}
          />
        </div>
        <div>
          <ThemeSettings
            activeTheme={activeTheme}
            onThemeChange={onThemeChange}
          />
        </div>
        <div>
          <AccentColorSettings
            themeColors={themeColors}
            onThemeColorsChange={onThemeColorsChange}
            themeTextColorIndex={themeTextColorIndex}
            onThemeTextColorChange={onThemeTextColorChange}
          />
        </div>
        <div>
          <TypographySettings
            activeFont={activeFont}
            onFontChange={onFontChange}
          />
        </div>
        <div>
          <FontSizeScaling/>
        </div>
        
      </div>
    </div>
  );
};

export default AppearanceSettings;
