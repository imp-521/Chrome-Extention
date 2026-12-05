import { useState } from "react";
import { FaUndo, FaSearch, FaCheck } from "react-icons/fa";

type TypographySettingsProps = {
  activeFont: string;
  onFontChange: (font: string) => void;
};

const DEFAULT_FONT = "Outfit";

const FONT_CATEGORIES = ["All", "Sans", "Mono", "Serif", "Display", "Retro"];

const FONT_OPTIONS = [
  {
    name: "Outfit",
    category: "Sans",
    description: "Modern and geometric",
  },
  {
    name: "Playfair Display",
    category: "Serif",
    description: "Elegant and classic",
  },
  {
    name: "Fira Code",
    category: "Mono",
    description: "Developer friendly",
  },
  {
    name: "Orbitron",
    category: "Display",
    description: "Futuristic typography",
  },
  {
    name: "Rajdhani",
    category: "Sans",
    description: "Clean and technical",
  },
  {
    name: "Share Tech Mono",
    category: "Mono",
    description: "Technical monospace",
  },
  {
    name: "Bangers",
    category: "Retro",
    description: "Comic book style",
  },
  {
    name: "Play",
    category: "Sans",
    description: "Simple and readable",
  },
];

const TypographySettings = ({
  activeFont,
  onFontChange,
}: TypographySettingsProps) => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredFonts = FONT_OPTIONS.filter((font) => {
    const matchesSearch = font.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || font.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  const handleReset = () => {
    onFontChange(DEFAULT_FONT);
  };

  return (
    <div className="w-full mt-1 rounded-2xl p-5 shadow-lg figma-glass-static flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h4 className="text-sm font-semibold">Base Typography Font</h4>

          <p className="text-[11px] opacity-60 text-xs">
            Select or search for a font to apply as the primary typeface.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-1.5 shrink-0 rounded-lg border border-white/20 px-3 py-1.5 text-[10px] opacity-70 hover:opacity-100 hover:bg-white/10 transition-all"
        >
          <FaUndo />
          Reset to Default
        </button>
      </div>

      {/* Active Font Preview */}
      <div className="rounded-xl border border-white/20 overflow-hidden">
        <div className="flex items-center justify-between gap-3 p-3 bg-white/10">
          <div className="min-w-0">
            <p
              className="text-lg truncate"
              style={{ fontFamily: `"${activeFont}", sans-serif` }}
            >
              The quick brown fox jumps over the lazy dog
            </p>

            <span className="text-[10px] opacity-50">{activeFont}</span>
          </div>

          <span
            className="shrink-0 text-sm font-semibold"
            style={{ fontFamily: `"${activeFont}", sans-serif` }}
          >
            Aa Bb 123
          </span>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-xs opacity-50" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search fonts..."
          className="w-full rounded-xl border border-white/30 bg-transparent py-2 pl-9 pr-3 text-xs outline-none focus:border-blue-500 transition-colors"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {FONT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full border px-3 py-1 text-[10px] transition-all ${
              activeCategory === category
                ? "bg-blue-500 text-white border-blue-500"
                : "border-white/30 hover:bg-white/10"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Font Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {filteredFonts.map((font) => {
          const isSelected = activeFont === font.name;

          return (
            <button
              key={font.name}
              type="button"
              onClick={() => onFontChange(font.name)}
              className={`relative flex flex-col items-start gap-2 rounded-xl border p-3 text-left transition-all ${
                isSelected
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-white/20 hover:bg-white/10"
              }`}
            >
              {/* Font Name */}
              <div className="flex items-center justify-between w-full">
                <span className="text-[11px] font-semibold">{font.name}</span>

                {isSelected && (
                  <FaCheck className="text-blue-500 text-[10px]" />
                )}
              </div>

              {/* Font Preview */}
              <p
                className="text-sm w-full truncate"
                style={{
                  fontFamily: `"${font.name}", sans-serif`,
                }}
              >
                Aa Bb 123 · Quick Fox
              </p>

              {/* Description */}
              <span className="text-[9px] opacity-50">{font.description}</span>
            </button>
          );
        })}

        {filteredFonts.length === 0 && (
          <p className="col-span-full py-5 text-center text-xs opacity-50">
            No fonts found.
          </p>
        )}
      </div>
    </div>
  );
};

export default TypographySettings;
