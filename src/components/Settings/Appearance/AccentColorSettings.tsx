
import React from "react";
import { FaArrowRight, FaCheck } from "react-icons/fa";

type AccentColorSettingsProp = {
  themeColors: string[];
  onThemeColorsChange: (colors: string[]) => void;
  themeTextColorIndex: number;
  onThemeTextColorChange: (index: number) => void;
};

const THEME_PRESETS = [
  { id: "slate", colors: ["#DCE3EA", "#AAB7C4", "#64748B", "#334155"] },
  { id: "ocean", colors: ["#BAE6FD", "#38BDF8", "#0284C7", "#075985"] },
  { id: "forest", colors: ["#BBF7D0", "#4ADE80", "#16A34A", "#166534"] },
  { id: "sunset", colors: ["#FEF08A", "#FACC15", "#D97706", "#92400E"] },
  { id: "orange", colors: ["#FED7AA", "#FB923C", "#EA580C", "#9A3412"] },
  { id: "rose", colors: ["#FECDD3", "#FB7185", "#E11D48", "#9F1239"] },
  { id: "purple", colors: ["#E9D5FF", "#C084FC", "#9333EA", "#6B21A8"] },
  { id: "gray", colors: ["#E5E7EB", "#9CA3AF", "#6B7280", "#374151"] },
];

const AccentColorSettings = ({
  themeColors,
  onThemeColorsChange,
  themeTextColorIndex,
  onThemeTextColorChange,
}: AccentColorSettingsProp) => {
  const isSelectedPalette = (colors: string[]) =>
    colors.every(
      (color, index) =>
        color.toLowerCase() === themeColors[index]?.toLowerCase()
    );

  const handleColorChange = (index: number, newColor: string) => {
    const updatedColors = [...themeColors];
    updatedColors[index] = newColor;
    onThemeColorsChange(updatedColors);
  };

  return (
    <div className="mt-1 w-full rounded-2xl p-5 shadow-lg figma-glass-static flex flex-col gap-5">

      {/* Header */}
      <div className="flex flex-col gap-1">
        <h4 className="text-sm font-semibold">
          Theme Accent Palette
        </h4>

        <p className="text-[11px] opacity-60">
          Select a signature 4-color gradient palette or customize all 4 shades.
        </p>
      </div>

      {/* Preset Palettes */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium">
            Preset Palettes
          </span>

          <span className="text-[10px] opacity-50 flex items-center gap-1">
            <span>Light</span>
            <FaArrowRight />
            <span>Dark</span>
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {THEME_PRESETS.map((preset) => {
            const selected = isSelectedPalette(preset.colors);

            return (
              <button
                key={preset.id}
                type="button"
                title={preset.id}
                onClick={() =>
                  onThemeColorsChange([...preset.colors])
                }
                className={`h-9 rounded-lg p-1 border-2 transition-all duration-200 ${
                  selected
                    ? "border-blue-500 scale-105 shadow-md"
                    : "border-transparent hover:border-white/40"
                }`}
              >
                <div className="flex h-full w-full overflow-hidden rounded-md">
                  {preset.colors.map((color, index) => (
                    <span
                      key={index}
                      className="flex-1"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom 4-Color Selection */}
      <div className="flex flex-col gap-3">
        <span className="text-xs font-medium">
          Custom 4-Color Selection
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {themeColors.map((color, index) => (
            <label
              key={index}
              className="flex items-center gap-2 min-w-0 rounded-lg border border-white/20 bg-black/5 px-2 py-2 cursor-pointer hover:bg-white/10 transition-colors"
            >
              <input
                type="color"
                value={color}
                onChange={(e) =>
                  handleColorChange(index, e.target.value)
                }
                className="w-4 h-4 shrink-0 cursor-pointer rounded-full border-0 bg-transparent"
                title={`Change color ${index + 1}`}
              />

              <span className="text-[10px] truncate opacity-80">
                {color.toUpperCase()}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Text & Accent Color */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium">
            Text & Accent Color
          </span>

          <span className="text-[10px] opacity-50">
            Select from Theme Shades
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {themeColors.map((color, index) => {
            const selected = themeTextColorIndex === index;

            return (
              <button
                key={index}
                type="button"
                onClick={() => onThemeTextColorChange(index)}
                className={`flex items-center gap-2 min-w-0 rounded-lg border px-2 py-2 transition-all ${
                  selected
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-white/20 hover:bg-white/10"
                }`}
              >
                <span
                  className="w-3 h-3 shrink-0 rounded-full border border-black/10"
                  style={{ backgroundColor: color }}
                />

                <span className="text-[10px] truncate">
                  {color.toUpperCase()}
                </span>

                {selected && (
                  <span>
                  <FaCheck className="ml-12 text-[10px] text-blue-500" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default AccentColorSettings;
