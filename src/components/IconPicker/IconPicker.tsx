import React, { useEffect, useMemo, useRef, useState } from "react";
import { RiCloseLine } from "react-icons/ri";

import {
  useFloating,
  offset,
  flip,
  shift,
  autoUpdate,
} from "@floating-ui/react";

type IconPickerProps = {
  onClose: () => void;
  onSelect: (icon: string) => void;
  selectedIcon: string;
  referenceElement?: HTMLButtonElement | null;
};

const ICONS = [
  { icon: "☀️", name: "Sun", category: "Nature" },
  { icon: "🌙", name: "Moon", category: "Nature" },
  { icon: "⭐", name: "Star", category: "Nature" },
  { icon: "🔥", name: "Fire", category: "Nature" },
  { icon: "🌈", name: "Rainbow", category: "Nature" },
  { icon: "🌻", name: "Sunflower", category: "Nature" },
  { icon: "✨", name: "Sparkles", category: "Nature" },

  { icon: "📱", name: "Phone", category: "Objects" },
  { icon: "💻", name: "Laptop", category: "Objects" },
  { icon: "⌚", name: "Watch", category: "Objects" },
  { icon: "🎧", name: "Headphones", category: "Objects" },
  { icon: "📚", name: "Books", category: "Objects" },
  { icon: "🤖", name: "Robot", category: "Objects" },
  { icon: "📰", name: "News", category: "Objects" },

  { icon: "🏃", name: "Running", category: "Activities" },
  { icon: "⚽", name: "Football", category: "Activities" },
];

const IconPicker = ({
  onClose,
  onSelect,
  selectedIcon,
  referenceElement,
}: IconPickerProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [customIcon, setCustomIcon] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const popoverRef = useRef<HTMLDivElement>(null);

  const { refs, floatingStyles } = useFloating({
    elements: {
      reference: referenceElement ?? null,
    },
    placement: "right",
    middleware: [offset(8), flip(), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  });

  const filteredIcons = useMemo(() => {
    return ICONS.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      const matchesSearch = item.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleAddCustomIcon = () => {
    if (!customIcon.trim()) return;

    onSelect(customIcon.trim());
    onClose();
    setCustomIcon("");
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  return (
    <div
      ref={(node) => {
        popoverRef.current = node;
        refs.setFloating(node);
      }}
      style={floatingStyles}
      className={`icon-picker manga-icon-picker absolute right-0 top-10 z-50 w-65 h-[300px] rounded-2xl p-3 flex flex-col gap-2 border border-white/15 bg-slate-900 text-white shadow-2xl`}
    >
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <span className="manga-picker-title text-[10px] uppercase tracking-wider font-bold">
          Select Icon
        </span>

        <button
          type="button"
          onClick={onClose}
          className="manga-no-press h-6 w-6 rounded-lg border border-white/15 flex items-center justify-center"
        >
          <RiCloseLine className="text-base" />
        </button>
      </div>

      {/* Search */}
      <div className="relative shrink-0">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
          }}
          placeholder="Search icons..."
          className="manga-picker-input w-full h-8 rounded-lg border border-white/10 bg-white/5 px-3 text-xs text-white placeholder:text-slate-400 outline-none focus:border-blue-500"
        />
      </div>

      {/* Categories */}
      <div className="flex items-center gap-1 overflow-x-auto shrink-0">
        <button
          onClick={() => setActiveCategory("All")}
          className={`manga-picker-category manga-no-press px-2 py-1 rounded-md text-[10px] font-bold ${
            activeCategory === "All"
              ? "bg-blue-500 text-white"
              : "text-slate-400 hover:bg-white/10"
          } whitespace-nowrap`}
        >
          All
        </button>

        <button
          onClick={() => setActiveCategory("Nature")}
          className={`manga-picker-category manga-no-press px-2 py-1 rounded-md text-[10px] font-medium ${
            activeCategory === "Nature"
              ? "bg-blue-500 text-white"
              : "text-slate-400 hover:bg-white/10"
          } whitespace-nowrap`}
        >
          Nature
        </button>

        <button
          onClick={() => setActiveCategory("Objects")}
          className={`manga-picker-category manga-no-press px-2 py-1 rounded-md text-[10px] font-medium ${
            activeCategory === "Objects"
              ? "bg-blue-500 text-white"
              : "text-slate-400 hover:bg-white/10"
          } whitespace-nowrap`}
        >
          Objects
        </button>

        <button
          onClick={() => setActiveCategory("Activities")}
          className={`manga-picker-category manga-no-press px-2 py-1 rounded-md text-[10px] font-medium ${
            activeCategory === "Activities"
              ? "bg-blue-500 text-white"
              : "text-slate-400 hover:bg-white/10"
          } whitespace-nowrap`}
        >
          Activities
        </button>
      </div>

      {/* Icons Grid */}
      <div className="grid grid-cols-6 gap-1 overflow-y-auto flex-1 content-start scrollbar-hide">
        {filteredIcons.map((item, index) => (
          <button
            key={index}
            type="button"
            onClick={() => {
              onSelect(item.icon);
              onClose();
            }}
            className={`manga-picker-item manga-no-press aspect-square rounded-lg flex items-center justify-center text-lg transition-colors ${
              selectedIcon === item.icon
                ? "bg-blue-500 text-white"
                : "hover:bg-white/10"
            }`}
          >
            {item.icon}
          </button>
        ))}
      </div>

      {/* Custom Icon */}
      <div className="shrink-0 border-t border-white/10 pt-2">
        <span className="block mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Custom Icon
        </span>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={customIcon}
            onChange={(e) => {
              setCustomIcon(e.target.value);
            }}
            placeholder="Paste emoji or icon..."
            className="flex-1 min-w-0 h-8 rounded-lg border border-white/10 bg-white/5 px-3 text-xs text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
          />

          <button
            type="button"
            onClick={handleAddCustomIcon}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAddCustomIcon();
              }
            }}
            className="manga-picker-category manga-no-press h-8 px-3 rounded-lg bg-blue-500 text-white text-xs font-bold hover:bg-blue-600 transition-colors"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default IconPicker;
