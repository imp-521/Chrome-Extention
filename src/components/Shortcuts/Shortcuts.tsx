"use client"
import React from "react";
import type { Shortcut } from "@/src/components/Settings/settings.types";
import { brandIcons } from "@/src/components/IconPicker/iconRegistry";

type ShortcutsProps = {
  shortcuts: Shortcut[];
};

const Shortcuts = ({ shortcuts }: ShortcutsProps) => {
  return (
    <div className="absolute right-5 top-1/2 -translate-y-1/2 flex gap-4 flex-col">
      {shortcuts.map((shortcut) => {
        const Icon = shortcut.icon
          ? brandIcons[shortcut.icon]
          : null;

        const isImage =
          shortcut.icon?.startsWith("data:image/") ?? false;

        return (
          <div key={shortcut.id}>
            <a
              href={shortcut.url}
              target="_blank"
              rel="noopener noreferrer"
              title={shortcut.name}
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/20 text-white figma-glass-static overflow-hidden"
            >
              {isImage ? (
                <img
                  src={shortcut.icon!}
                  alt={shortcut.name}
                  className="w-full h-full object-cover"
                />
              ) : Icon ? (
                <Icon size={22} />
              ) : shortcut.icon ? (
                <span className="text-lg">{shortcut.icon}</span>
              ) : (
                <span>
                  {shortcut.name.charAt(0).toUpperCase() || "?"}
                </span>
              )}
            </a>
          </div>
        );
      })}
    </div>
  );
};

export default Shortcuts;
