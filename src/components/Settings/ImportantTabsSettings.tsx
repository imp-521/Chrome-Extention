
"use client";

import React, { useState } from "react";
import {
  FiMove,
  FiBookOpen,
  FiStar,
  FiCode,
  FiFileText,
  FiChevronDown,
  FiTrash2,
  FiPlus,
  FiCornerDownRight,
  FiX,
} from "react-icons/fi";

type TabLink = {
  id: number;
  name: string;
  url: string;
};

type TabBundle = {
  id: number;
  name: string;
  icon: React.ReactNode;
  links: TabLink[];
};

const DEFAULT_BUNDLES: TabBundle[] = [
  {
    id: 1,
    name: "Study",
    icon: <FiBookOpen />,
    links: [],
  },
  {
    id: 2,
    name: "AI Engineering",
    icon: <FiStar />,
    links: [],
  },
  {
    id: 3,
    name: "DSA (LeetCode & CP)",
    icon: <FiCode />,
    links: [],
  },
  {
    id: 4,
    name: "News",
    icon: <FiFileText />,
    links: [],
  },
];

const ImportantTabsSettings = () => {
  const [bundles, setBundles] =
    useState<TabBundle[]>(DEFAULT_BUNDLES);

  const [draggedId, setDraggedId] =
    useState<number | null>(null);

  const [expandedId, setExpandedId] =
    useState<number | null>(null);

  // Change Bundle Name
  const handleNameChange = (
    id: number,
    newName: string
  ) => {
    setBundles((prev) =>
      prev.map((bundle) =>
        bundle.id === id
          ? { ...bundle, name: newName }
          : bundle
      )
    );
  };

  // Delete Bundle
  const handleDeleteBundle = (id: number) => {
    setBundles((prev) =>
      prev.filter((bundle) => bundle.id !== id)
    );

    if (expandedId === id) {
      setExpandedId(null);
    }
  };

  // Add New Bundle
  const handleAddBundle = () => {
    const newBundle: TabBundle = {
      id: Date.now(),
      name: "New Group",
      icon: <FiBookOpen />,
      links: [],
    };

    setBundles((prev) => [...prev, newBundle]);
  };

  // Toggle Links Section
  const handleToggleLinks = (id: number) => {
    setExpandedId((prev) =>
      prev === id ? null : id
    );
  };

  // Add New Link
  const handleAddLink = (bundleId: number) => {
    const newLink: TabLink = {
      id: Date.now(),
      name: "Link",
      url: "https://",
    };

    setBundles((prev) =>
      prev.map((bundle) =>
        bundle.id === bundleId
          ? {
              ...bundle,
              links: [...bundle.links, newLink],
            }
          : bundle
      )
    );
  };

  // Change Link Name or URL
  const handleLinkChange = (
    bundleId: number,
    linkId: number,
    field: "name" | "url",
    value: string
  ) => {
    setBundles((prev) =>
      prev.map((bundle) =>
        bundle.id === bundleId
          ? {
              ...bundle,
              links: bundle.links.map((link) =>
                link.id === linkId
                  ? { ...link, [field]: value }
                  : link
              ),
            }
          : bundle
      )
    );
  };

  // Delete Link
  const handleDeleteLink = (
    bundleId: number,
    linkId: number
  ) => {
    setBundles((prev) =>
      prev.map((bundle) =>
        bundle.id === bundleId
          ? {
              ...bundle,
              links: bundle.links.filter(
                (link) => link.id !== linkId
              ),
            }
          : bundle
      )
    );
  };

  // Drag Start
  const handleDragStart = (
    event: React.DragEvent<HTMLDivElement>,
    id: number
  ) => {
    setDraggedId(id);
    event.dataTransfer.effectAllowed = "move";
  };

  // Drag Over
  const handleDragOver = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
  };

  // Drop
  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>,
    targetId: number
  ) => {
    event.preventDefault();

    if (draggedId === null || draggedId === targetId) {
      return;
    }

    setBundles((prev) => {
      const draggedIndex = prev.findIndex(
        (bundle) => bundle.id === draggedId
      );

      const targetIndex = prev.findIndex(
        (bundle) => bundle.id === targetId
      );

      if (draggedIndex === -1 || targetIndex === -1) {
        return prev;
      }

      const updatedBundles = [...prev];

      const [draggedBundle] = updatedBundles.splice(
        draggedIndex,
        1
      );

      const adjustedTargetIndex =
        draggedIndex < targetIndex
          ? targetIndex - 1
          : targetIndex;

      updatedBundles.splice(
        adjustedTargetIndex,
        0,
        draggedBundle
      );

      return updatedBundles;
    });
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
            Organize multiple website links into one-click tab
            groups. Drag tab cards up or down to reorder them.
          </p>
        </div>

        {/* Bundles List */}
        <div className="flex flex-col gap-4">
          {bundles.map((bundle) => (
            <div key={bundle.id} className="w-full">

              {/* Bundle Card */}
              <div
                draggable
                onDragStart={(event) =>
                  handleDragStart(event, bundle.id)
                }
                onDragOver={handleDragOver}
                onDrop={(event) =>
                  handleDrop(event, bundle.id)
                }
                onDragEnd={() => setDraggedId(null)}
                className={`flex flex-wrap items-center gap-2 bg-black/30 p-3 transition ${
                  draggedId === bundle.id
                    ? "opacity-40"
                    : "opacity-100"
                } ${expandedId === bundle.id ? "rounded-t-2xl" : "rounded-2xl"}` }
              >
                {/* Drag Handle */}
                <div className="flex h-9 w-7 shrink-0 cursor-grab items-center justify-center text-white/30 active:cursor-grabbing">
                  <FiMove size={15} />
                </div>

                {/* Bundle Icon */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border figma-glass-static">
                  {bundle.icon}
                </div>

                {/* Bundle Name */}
                <input
                  type="text"
                  value={bundle.name}
                  onChange={(event) =>
                    handleNameChange(
                      bundle.id,
                      event.target.value
                    )
                  }
                  className="h-10 min-w-0 flex-1 rounded-xl border border-white/[0.06] bg-black/40 px-3 text-xs font-medium text-white/90 outline-none transition-colors placeholder:text-white/30 focus:border-white/25"
                />

                {/* Links Button */}
                <button
                  onClick={() =>
                    handleToggleLinks(bundle.id)
                  }
                  className={`flex shrink-0 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-3 text-[11px] font-semibold text-white/60 transition hover:bg-white/15 ${
                    expandedId === bundle.id
                      ? "bg-white/10"
                      : ""
                  }`}
                >
                  <span>{bundle.links.length} links</span>

                  <FiChevronDown
                    size={13}
                    className={`transition-transform duration-200 ${
                      expandedId === bundle.id
                        ? "rotate-180"
                        : ""
                    }`}
                  />
                </button>

                {/* Delete Bundle */}
                <button
                  onClick={() =>
                    handleDeleteBundle(bundle.id)
                  }
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-white/40 transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400"
                >
                  <FiTrash2 size={14} />
                </button>
              </div>

              {/* Expanded Links */}
              {expandedId === bundle.id && (
                <div className="rounded-b-2xl bg-black/40 px-3 pb-3 pt-3">

                  {/* Links List */}
                  <div className="flex flex-col gap-2">
                    {bundle.links.map((link) => (
                      <div
                        key={link.id}
                        className="flex items-center gap-2"
                      >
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
                              event.target.value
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
                              event.target.value
                            )
                          }
                          placeholder="https://"
                          className="h-10 min-w-0 flex-1 rounded-xl border border-white/10 bg-black/30 px-3 text-xs text-white/80 outline-none transition-colors placeholder:text-white/40 focus:border-white/25"
                        />

                        {/* Delete Link */}
                        <button
                          onClick={() =>
                            handleDeleteLink(
                              bundle.id,
                              link.id
                            )
                          }
                          aria-label="Delete link"
                          className="flex h-9 w-7 shrink-0 items-center justify-center text-white/35 transition hover:text-red-400"
                        >
                          <FiX size={15} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add Link Button */}
                  <button
                    onClick={() =>
                      handleAddLink(bundle.id)
                    }
                    className="flex items-center gap-2 rounded-xl  px-4 py-2 text-[11px] font-medium text-white/65 transition hover:bg-white/10 hover:text-white figma-glass-static"
                  >
                    <FiPlus size={13} />
                    <span>Add Link</span>
                  </button>

                </div>
              )}
            </div>
          ))}
        </div>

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
