
"use client";

import { useState } from "react";

const FONT_SIZES = [
  {
    label: "Small",
    size: 14,
    percentage: "87.5%",
    description: "Smaller typography",
  },
  {
    label: "Compact",
    size: 15,
    percentage: "93.8%",
    description: "Compact typography",
  },
  {
    label: "Default",
    size: 16,
    percentage: "100%",
    description: "Base typography sizing",
  },
  {
    label: "Large",
    size: 18,
    percentage: "112.5%",
    description: "Larger typography",
  },
  {
    label: "Extra Large",
    size: 20,
    percentage: "125%",
    description: "Maximum typography sizing",
  },
];

const FontSizeScaling = () => {
  const [activeSize, setActiveSize] = useState(2);
  const selectedSize = FONT_SIZES[activeSize];

  return (
    <div className="w-full rounded-[28px] border border-white/20 bg-white/15 p-6 shadow-xl backdrop-blur-2xl flex flex-col gap-6">

      {/* Header */}
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-semibold">
          Font Size Scaling
        </h3>

        <p className="text-xs opacity-50">
          Adjust base typography scale proportionally across all widgets and dashboard elements.
        </p>
      </div>

      {/* Selected Size */}
      <div className="flex items-center justify-between rounded-2xl bg-black/50 px-6 py-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold">
            {selectedSize.label}
          </span>

          <span className="text-[10px] opacity-50">
            {selectedSize.description}
          </span>
        </div>

        <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[11px] font-semibold">
          {selectedSize.size}px ({selectedSize.percentage})
        </span>
      </div>

      {/* Slider */}
      <div className="relative px-3 pt-3">

        {/* Track */}
        <div className="absolute left-3 right-3 top-[18px] h-[3px] rounded-full bg-white/20" />

        {/* Progress */}
        <div
          className="absolute left-3 top-[18px] h-[3px] rounded-full bg-white/80"
          style={{
            width: `${(activeSize / 4) * 100}%`,
          }}
        />

        {/* Range Input */}
        <input
          type="range"
          min={0}
          max={4}
          step={1}
          value={activeSize}
          onChange={(e) => setActiveSize(Number(e.target.value))}
          className="relative z-10 h-3 w-full cursor-pointer appearance-none bg-transparent accent-white"
          aria-label="Font size scaling"
        />

        {/* Markers */}
        <div className="pointer-events-none absolute left-3 right-3 top-[13px] flex justify-between">
          {FONT_SIZES.map((font, index) => (
            <div
              key={font.label}
              className={`h-3 w-3 rounded-full border transition-all ${
                activeSize === index
                  ? "scale-125 border-white bg-white ring-4 ring-white/20"
                  : index < activeSize
                    ? "border-white bg-white"
                    : "border-white/40 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Presets */}
      <div className="grid grid-cols-5 gap-2">
        {FONT_SIZES.map((font, index) => {
          const isActive = activeSize === index;

          return (
            <button
              key={font.label}
              type="button"
              onClick={() => setActiveSize(index)}
              className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 transition-all ${
                isActive
                  ? "bg-white/25 border border-white/10"
                  : "border border-transparent hover:bg-white/10"
              }`}
            >
              <span className={`text-[10px] font-semibold ${
                isActive ? "opacity-100" : "opacity-60"
              }`}>
                {font.label}
              </span>

              <span className="text-[9px] opacity-50">
                {font.size}px
              </span>

              <span className="text-[9px] opacity-40">
                ({font.percentage})
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Preview */}
      <div className="rounded-2xl border border-white/10 bg-black/50 p-4 flex flex-col gap-3">

        <div className="flex items-center justify-between gap-2">
          <span className="text-[9px] font-medium uppercase tracking-wide opacity-60">
            Live Typography Scale Preview
          </span>

          <span className="text-[9px] opacity-50">
            Font: Outfit • {selectedSize.size}px
          </span>
        </div>

        <p
          className="leading-relaxed transition-all duration-200"
          style={{
            fontSize: `${selectedSize.size}px`,
          }}
        >
          The quick brown fox jumps over the lazy dog. 1234567890
        </p>
      </div>

    </div>
  );
};

export default FontSizeScaling;
 