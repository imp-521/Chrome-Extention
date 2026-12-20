"use client";

import type { IconType } from "react-icons";
import React, { useRef, useState } from "react";
import { FiMove, FiPlus, FiImage, FiTrash2 } from "react-icons/fi";
import {
  DEFAULT_SHORTCUTS,
  type Shortcut,
} from "@/src/components/Settings/settings.types";
import IconPicker from "../IconPicker/IconPicker";
import { AiOutlineOpenAI } from "react-icons/ai";
import { SiClaude, SiDeepseek, SiGithubcopilot, SiGooglegemini, SiPerplexity } from "react-icons/si";
import { DragDropProvider } from "@dnd-kit/react";
import { useSortable } from "@dnd-kit/react/sortable";
import { move } from "@dnd-kit/helpers";


type SortableShortcutProps = {
  id: number;
  index: number;
  children: React.ReactNode;
};

const SortableShortcut = ({
  id,
  index,
  children,
}: SortableShortcutProps) => {
  const { ref, isDragging } = useSortable({ id, index });

  return (
    <div
      ref={ref}
      className={`flex flex-wrap items-center gap-2 rounded-2xl bg-black/30 p-3 transition ${isDragging ? "opacity-40" : "opacity-100"
        }`}
    >
      {children}
    </div>
  );
};

type TaskbarShortcutsProps = {
  shortcuts: Shortcut[];
  setShortcuts: React.Dispatch<React.SetStateAction<Shortcut[]>>;
};

const shortcutIcons: Record<string, IconType> = {
  chatgpt: AiOutlineOpenAI,
  gemini: SiGooglegemini,
  claude: SiClaude,
  copilot: SiGithubcopilot,
  perplexity: SiPerplexity,
  deepseek: SiDeepseek,
};

const TaskbarShortcuts = ({
  shortcuts,
  setShortcuts,
}: TaskbarShortcutsProps) => {
  const [activeIconPickerId, setActiveIconPickerId] = useState<number | null>(
    null,
  );

  // File Input Refs
  const fileInputRefs = useRef<Record<number, HTMLInputElement | null>>({});

  const [referenceElement, setReferenceElement] =
    useState<HTMLButtonElement | null>(null);

  // Handle Shortcut Changes
  const handleShortcutChange = (
    id: number,
    field: "name" | "url",
    value: string,
  ) => {
    setShortcuts((prev) =>
      prev.map((shortcut) =>
        shortcut.id === id ? { ...shortcut, [field]: value } : shortcut,
      ),
    );
  };

  // Add New Shortcut
  const handleAddShortcut = () => {
    const newShortcut: Shortcut = {
      id: Date.now(),
      name: "",
      url: "",
      icon: null,
    };

    setShortcuts((prev) => [...prev, newShortcut]);
  };

  // Delete Shortcut
  const handleDeleteShortcut = (id: number) => {
    setShortcuts((prev) => prev.filter((shortcut) => shortcut.id !== id));
  };

  // Handle Icon Upload
  const handleIconUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: number,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const imageUrl = reader.result;

      if (typeof imageUrl !== "string") return;

      setShortcuts((prev) =>
        prev.map((shortcut) =>
          shortcut.id === id ? { ...shortcut, icon: imageUrl } : shortcut,
        ),
      );
    };

    reader.readAsDataURL(file);

    event.target.value = "";
  };


  const handleIconSelect = (id: number, icon: string) => {
    setShortcuts((prev) =>
      prev.map((shortcut) =>
        shortcut.id === id ? { ...shortcut, icon } : shortcut,
      ),
    );

    setActiveIconPickerId(null);
  };

  return (
    <div className="w-full flex flex-col gap-5">
      {/* Header */}
      <div>
        <h3 className="font-bold">Taskbar Shortcuts</h3>
      </div>

      {/* Main Card */}
      <div className="figma-glass-static rounded-2xl p-5 shadow-lg">
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-white">
              Taskbar Quick Launchers
            </h4>

            <p className="max-w-2xl text-xs leading-5 text-white/40">
              Customize AI tools, developer bookmarks, and custom web links in
              your top taskbar. Drag shortcut cards up or down to reorder them.
            </p>
          </div>

          {/* Add Shortcut Button */}
          <button
            type="button"
            onClick={handleAddShortcut}
            className="flex items-center gap-3 rounded-2xl px-4 py-3 text-xs font-semibold text-white/80 transition figma-glass-static"
          >
            <FiPlus size={16} />
            <span>Add Shortcut</span>
          </button>
        </div>

        <div className="my-5 border-t border-white/10" />

        {/* Shortcuts List */}
        <div className="space-y-3">
          <DragDropProvider
            onDragEnd={(event) => {
              if (event.canceled) return;
              setShortcuts((items) => move(items, event));
            }}
          >
            {shortcuts.map((shortcut, index) => {
              const Icon = shortcut.icon
                ? shortcutIcons[shortcut.icon]
                : null;
              const isImage = shortcut.icon?.startsWith("data:image/") ?? false;
              return (
                <SortableShortcut
                  key={shortcut.id}
                  id={shortcut.id}
                  index={index}
                >
                  {/* Drag Handle */}
                  <div className="flex h-9 w-7 shrink-0 cursor-grab items-center justify-center text-white/30 active:cursor-grabbing">
                    <FiMove size={15} />
                  </div>

                  {/* Shortcut Icon */}
                  <button
                    type="button"
                    onClick={(event) => {
                      setReferenceElement(event.currentTarget)
                      setActiveIconPickerId(
                        activeIconPickerId === shortcut.id
                          ? null
                          : shortcut.id
                      )
                    }} className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white/5 figma-glass-static">
                    {isImage ? (
                      <img
                        src={shortcut.icon!}
                        alt={shortcut.name}
                        className="h-full w-full object-cover"
                      />
                    ) : Icon ? (
                      <Icon size={22} className="text-white" />
                    ) : shortcut.icon ? (
                      <span className="text-lg">{shortcut.icon}</span>
                    ) : (
                      <span className="text-white/70">
                        {shortcut.name.charAt(0).toUpperCase() || "?"}
                      </span>
                    )}
                  </button>

                  {activeIconPickerId === shortcut.id && (
                    <IconPicker
                      selectedIcon={shortcut.icon ?? ""}
                      onClose={() => setActiveIconPickerId(null)}
                      onSelect={(icon) => handleIconSelect(shortcut.id, icon)}
                      referenceElement={referenceElement}
                    />
                  )}

                  {/* Shortcut Name */}
                  <input
                    type="text"
                    value={shortcut.name}
                    onChange={(event) =>
                      handleShortcutChange(shortcut.id, "name", event.target.value)
                    }
                    placeholder="Shortcut Name"
                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/40 px-3 py-3 text-[11px] text-white outline-none placeholder:text-white/30 focus:border-white/30"
                  />

                  {/* Shortcut URL */}
                  <input
                    type="text"
                    value={shortcut.url}
                    onChange={(event) =>
                      handleShortcutChange(shortcut.id, "url", event.target.value)
                    }
                    placeholder="Website URL"
                    className="min-w-0 flex-[1.1] rounded-xl border border-white/10 bg-black/40 px-3 py-3 text-[11px] text-white outline-none placeholder:text-white/30 focus:border-white/30"
                  />

                  {/* Upload Image Button */}
                  <button
                    type="button"
                    onClick={() => fileInputRefs.current[shortcut.id]?.click()}
                    className="flex shrink-0 items-center gap-2 rounded-xl px-3 py-3 text-[11px] font-semibold text-white/60 transition hover:bg-white/15 figma-glass-static"
                  >
                    <FiImage size={13} />
                    Upload Image
                  </button>

                  {/* Hidden Image Input */}
                  <input
                    ref={(element) => {
                      fileInputRefs.current[shortcut.id] = element;
                    }}
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(event) => handleIconUpload(event, shortcut.id)}
                  />

                  {/* Delete Button */}
                  <button
                    type="button"
                    onClick={() => handleDeleteShortcut(shortcut.id)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-white/40 transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400"
                  >
                    <FiTrash2 size={14} />
                  </button>

                </SortableShortcut>
              )
            })}

            {/* Empty State */}
            {shortcuts.length === 0 && (
              <p className="rounded-xl bg-black/20 p-5 text-center text-xs text-white/40">
                No shortcuts available. Add a new shortcut to get started.
              </p>
            )}
          </DragDropProvider>
        </div>
      </div>
    </div>
  );
};

export default TaskbarShortcuts;




