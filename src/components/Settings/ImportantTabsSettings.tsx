"use client";
import { DragDropProvider } from "@dnd-kit/react";
import { useSortable } from "@dnd-kit/react/sortable";
import { move } from "@dnd-kit/helpers";
import IconPicker from "@/src/components/IconPicker/IconPicker";
import React, { useState } from "react";
import { brandIcons } from "../IconPicker/iconRegistry";
import type {
  TabBundle,
  TabLink,
} from "@/src/components/Settings/settings.types";
import { FiChevronDown, FiCornerDownRight, FiMove, FiPlus, FiTrash2, FiX } from "react-icons/fi";

type ImportantTabsSettingsProps = {
  importantTabs: TabBundle[]
  setImportantTabs: React.Dispatch<React.SetStateAction<TabBundle[]>>;
}

type SortableBundleProps = {
  id: number;
  index: number;
  children: React.ReactNode;
};

function SortableBundle({ id, index, children }: SortableBundleProps) {
  const { ref, isDragging } = useSortable({
    id,
    index,
  });

  return (
    <div
      ref={ref}
      className={`w-full ${isDragging ? "opacity-40" : "opacity-100"}`}
    >
      {children}
    </div>
  );
}

const ImportantTabsSettings = ({ importantTabs, setImportantTabs }: ImportantTabsSettingsProps) => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [activeIconPickerId, setActiveIconPickerId] = useState<number | null>(
    null,
  );
  const [iconPickerReference, setIconPickerReference] =
    useState<HTMLButtonElement | null>(null);
  // Change Bundle Name
  const handleNameChange = (id: number, newName: string) => {
    setImportantTabs((prev) =>
      prev.map((bundle) =>
        bundle.id === id ? { ...bundle, name: newName } : bundle,
      ),
    );
  };

  // Delete Bundle
  const handleDeleteBundle = (id: number) => {
    setImportantTabs((prev) => prev.filter((bundle) => bundle.id !== id));

    if (expandedId === id) {
      setExpandedId(null);
    }
  };

  // Add New Bundle
  const handleAddBundle = () => {
    const newBundle: TabBundle = {
      id: Date.now(),
      name: "New Group",
      icon: "✨",
      links: [],
    };

    setImportantTabs((prev) => [...prev, newBundle]);
    setExpandedId(newBundle.id);
  };

  // Toggle Links Section
  const handleToggleLinks = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // Add New Link
  const handleAddLink = (bundleId: number) => {
    const newLink: TabLink = {
      id: Date.now(),
      name: "Link",
      url: "https://",
    };

    setImportantTabs((prev) =>
      prev.map((bundle) =>
        bundle.id === bundleId
          ? {
            ...bundle,
            links: [...bundle.links, newLink],
          }
          : bundle,
      ),
    );
  };

  // Change Link Name or URL
  const handleLinkChange = (
    bundleId: number,
    linkId: number,
    field: "name" | "url",
    value: string,
  ) => {
    setImportantTabs((prev) =>
      prev.map((bundle) =>
        bundle.id === bundleId
          ? {
            ...bundle,
            links: bundle.links.map((link) =>
              link.id === linkId ? { ...link, [field]: value } : link,
            ),
          }
          : bundle,
      ),
    );
  };

  // Delete Link
  const handleDeleteLink = (bundleId: number, linkId: number) => {
    setImportantTabs((prev) =>
      prev.map((bundle) =>
        bundle.id === bundleId
          ? {
            ...bundle,
            links: bundle.links.filter((link) => link.id !== linkId),
          }
          : bundle,
      ),
    );
  };

  return (
    <div className="w-full flex flex-col gap-5">
      <div>
        <h3 className="font-bold">Important Tabs</h3>
      </div>

      <div className="figma-glass-static rounded-2xl p-5 shadow-lg">
        {/* Header */}
        <div className="mb-4 border-b border-white/10 pb-5">
          <h2 className="mb-1 text-base font-semibold text-white/90">
            Important Tabs Bundles
          </h2>

          <p className="text-[11px] leading-relaxed text-white/45">
            Organize multiple website links into one-click tab groups. Drag tab
            cards up or down to reorder them.
          </p>
        </div>

        {/* Bundles List */}
        <DragDropProvider
          onDragEnd={(event) => {
            if (event.canceled) return;

            setImportantTabs((items) => move(items, event));
          }}
        >
          <div className="flex flex-col gap-4">
            {importantTabs.map((bundle, index) => {
              const Icon = brandIcons[bundle.icon];
              return (
                <SortableBundle key={bundle.id} id={bundle.id} index={index}>
                  {/* Bundle Card */}
                  <div
                    className={`flex flex-wrap items-center gap-2 bg-black/30 p-3 transition-all duration-300 ease-in-out relative ${expandedId === bundle.id ? "rounded-t-2xl" : "rounded-2xl"
                      }`}
                  >
                    {/* Drag Handle */}
                    <div className="flex h-9 w-7 shrink-0 cursor-grab items-center justify-center text-white/30 active:cursor-grabbing">
                      <FiMove size={15} />
                    </div>

                    <div className="relative">
                      {/* Bundle Icon */}
                      <button
                        type="button"
                        onClick={(event) => {
                          setIconPickerReference(event.currentTarget);
                          setActiveIconPickerId((prev) => {
                            const next = prev === bundle.id ? null : bundle.id;

                            console.log("Previous:", prev);
                            console.log("Next:", next);

                            return next;
                          });
                        }}
                        className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border figma-glass-static"
                      >
                        {Icon ? (
                          <Icon size={20} />
                        ) : (
                          <span>{bundle.icon}</span>
                        )}
                      </button>

                      {activeIconPickerId === bundle.id && (
                        <IconPicker
                          referenceElement={iconPickerReference}
                          selectedIcon={bundle.icon}
                          onClose={() => setActiveIconPickerId(null)}
                          onSelect={(icon) => {
                            setImportantTabs((prev) =>
                              prev.map((item) =>
                                item.id === bundle.id ? { ...item, icon } : item,
                              ),
                            );
                          }}
                        />
                      )}
                    </div>

                    {/* Bundle Name */}
                    <input
                      type="text"
                      value={bundle.name}
                      onChange={(event) =>
                        handleNameChange(bundle.id, event.target.value)
                      }
                      className="h-10 min-w-0 flex-1 rounded-xl border border-white/[0.06] bg-black/40 px-3 text-xs font-medium text-white/90 outline-none transition-colors placeholder:text-white/30 focus:border-white/25"
                    />

                    {/* Links Button */}
                    <button
                      onClick={() => handleToggleLinks(bundle.id)}
                      className={`flex shrink-0 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-[11px] font-semibold text-white/60 transition hover:bg-white/15 ${expandedId === bundle.id ? "bg-white/10" : ""
                        }`}
                    >
                      <span>{bundle.links.length} links</span>

                      <FiChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${expandedId === bundle.id ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {/* Delete Bundle */}
                    <button
                      onClick={() => handleDeleteBundle(bundle.id)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-white/40 transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>

                  {/* Expanded Links */}
                  {expandedId === bundle.id && (
                    <div className="rounded-b-2xl bg-black/40 px-3 pb-3 pt-3 flex flex-col gap-1">
                      {/* Links List */}
                      <div className="flex flex-col gap-2">
                        {bundle.links.map((link) => (
                          <div key={link.id} className="flex items-center gap-2 mb-2">
                            {/* Link Icon */}
                            <div className="flex w-5 shrink-0 items-center justify-center text-white/30">
                              <FiCornerDownRight size={14} />
                            </div>

                            {/* Link Name */}
                            <input
                              type="text"
                              value={link.name}
                              onChange={(event) =>
                                handleLinkChange(
                                  bundle.id,
                                  link.id,
                                  "name",
                                  event.target.value,
                                )
                              }
                              placeholder="Link name"
                              className="h-10 w-[145px] shrink-0 rounded-xl border border-white/10 bg-black/30 px-3 text-xs text-white/80 outline-none transition-colors placeholder:text-white/40 focus:border-white/25"
                            />

                            {/* Link URL */}
                            <input
                              type="text"
                              value={link.url}
                              onChange={(event) =>
                                handleLinkChange(
                                  bundle.id,
                                  link.id,
                                  "url",
                                  event.target.value,
                                )
                              }
                              placeholder="https://"
                              className="h-10 min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-3 text-xs text-white/80 outline-none transition-colors placeholder:text-white/40 focus:border-white/25"
                            />

                            {/* Delete Link */}
                            <button
                              onClick={() => handleDeleteLink(bundle.id, link.id)}
                              aria-label="Delete link"
                              className="flex h-9 w-7 shrink-0 items-center justify-center text-white/35 transition hover:text-red-400"
                            >
                              <FiX size={15} />
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* Add Link Button */}
                      <div>
                        <button
                          onClick={() => handleAddLink(bundle.id)}
                          className="flex items-center gap-2 rounded-xl px-4 py-2 text-[11px] font-medium text-white/65 transition hover:bg-white/10 hover:text-white figma-glass-static"
                        >
                          <FiPlus size={13} />
                          <span>Add Link</span>
                        </button>
                      </div>
                    </div>
                  )}
                </SortableBundle>
              )
            }

            )}
          </div>
        </DragDropProvider>

        {/* Add Bundle Button */}
        <button
          onClick={handleAddBundle}
          className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl text-xs font-medium text-white/70 transition-all hover:text-white figma-glass-static"
        >
          <FiPlus size={15} />
          <span>Add Tab Group</span>
        </button>
      </div>
    </div>
  );
};

export default ImportantTabsSettings;
