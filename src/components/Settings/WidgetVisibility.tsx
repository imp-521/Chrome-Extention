
import React from "react";
import type { WidgetVisibilityState } from "./settings.types";

import {
  FiClock,
  FiDroplet,
  FiMusic,
  FiFileText,
  FiActivity,
  FiCalendar,
  FiBookmark,
} from "react-icons/fi";

type WidgetVisibilityProps = {
  widgetVisibility: WidgetVisibilityState;
  onToggleWidget: (id: keyof WidgetVisibilityState) => void;
};

const WidgetVisibility = ({
  widgetVisibility,
  onToggleWidget,
}: WidgetVisibilityProps) => {

  // Widgets Information
  const widgets = [
    {
      id: "focus",
      title: "Focus Timer Widget",
      description: "Pomodoro & rest countdown timer card",
      icon: <FiClock />,
    },
    {
      id: "water",
      title: "Water Reminder Widget",
      description: "Liquid animation hydration goal & counter",
      icon: <FiDroplet />,
    },
    {
      id: "song",
      title: "24/7 Song Player Widget",
      description: "24/7 Lofi live stream music player",
      icon: <FiMusic />,
    },
    {
      id: "todo",
      title: "Notepad / To Do Checklist",
      description: "Quick notes and task checklist card",
      icon: <FiFileText />,
    },
    {
      id: "important-tabs",
      title: "Important Tabs Widget",
      description: "Categorized quick bookmarks and links",
      icon: <FiBookmark />,
    },
    {
      id: "time-boxing",
      title: "Time Boxing Routines",
      description: "Daily time blocking and scheduled task cards",
      icon: <FiCalendar />,
    },
    {
      id: "streak",
      title: "Streak Activity Grid",
      description: "Track your daily activity and consistency",
      icon: <FiActivity />,
    },
  ] satisfies {
    id: keyof WidgetVisibilityState;
    title: string;
    description: string;
    icon: React.ReactNode;
  }[];

  return (
    <div className="w-full flex flex-col gap-5">

      {/* Section Title */}
      <h2 className="text-base font-semibold text-white">
        Widget Visibility
      </h2>

      {/* Main Card */}
      <div className="rounded-2xl border figma-glass-static p-5 shadow-lg">

        {/* Card Header */}
        <div className="mb-4 border-b border-white/10 pb-4">
          <h3 className="text-sm font-semibold text-white/90">
            Dashboard Widgets Visibility
          </h3>

          <p className="mt-1 text-[11px] text-white/50">
            Control which widgets and tools are displayed on your main dashboard
            grid.
          </p>
        </div>

        {/* Widget List */}
        <div className="flex flex-col gap-2">
          {widgets.map((widget) => (
            <div
              key={widget.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-black/20 px-3 py-2.5 transition-colors hover:bg-black/30"
            >

              {/* Widget Information */}
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-lg text-white/70">
                  {widget.icon}
                </div>

                <div className="min-w-0">
                  <h4 className="truncate text-xs font-medium text-white/90">
                    {widget.title}
                  </h4>

                  <p className="mt-0.5 truncate text-[10px] text-white/45">
                    {widget.description}
                  </p>
                </div>
              </div>

              {/* Toggle */}
              <button
                type="button"
                role="switch"
                onClick={() => onToggleWidget(widget.id)}
                className={`relative h-[22px] w-[42px] shrink-0 rounded-full border transition-colors duration-200 ${
                  widgetVisibility[widget.id]
                    ? "border-white/20 bg-white/20"
                    : "border-white/10 bg-black/30"
                }`}
              >
                <span
                  className={`absolute top-[2px] h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-200 ${
                    widgetVisibility[widget.id]
                      ? "left-[22px]"
                      : "left-[2px]"
                  }`}
                />
              </button>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WidgetVisibility;
