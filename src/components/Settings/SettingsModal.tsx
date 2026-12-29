
import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { FiSettings } from "react-icons/fi";

import { SettingsTab, Wallpaper } from "./settings.types";
import type { PomodoroSettings, Station, ToneType, WidgetVisibilityState } from "./settings.types";

import SettingsSidebar from "./SettingsSidebar";
import AppearanceSettings from "./Appearance/AppearanceSettings";
import FocusAndReminders from "./Focus & Reminders/FocusAndReminders";
import SongPlayerSettings from "./SongPlayerSettings";
import TaskbarShortcuts from "./TaskbarShortcuts";
import ImportantTabsSettings from "./ImportantTabsSettings";
import WidgetVisibility from "./WidgetVisibility";
import { TabBundle } from "@/src/components/Settings/settings.types"
import type { Shortcut } from "@/src/components/Settings/settings.types";


type SettingsModalProps = {
  onClose: () => void;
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
  widgetVisibility: WidgetVisibilityState;
  onToggleWidget: (id: keyof WidgetVisibilityState) => void;
  setImportantTabs: React.Dispatch<React.SetStateAction<TabBundle[]>>;
  importantTabs: TabBundle[];
  shortcuts: Shortcut[];
  setShortcuts: React.Dispatch<React.SetStateAction<Shortcut[]>>;
  stations: Station[];
  setStations: React.Dispatch<React.SetStateAction<Station[]>>;
  autoPlay: boolean;
  setAutoPlay: React.Dispatch<React.SetStateAction<boolean>>;
  videoUrl: string;
  setVideoUrl: React.Dispatch<React.SetStateAction<string>>;
  selectedVideo: File | null;
  setSelectedVideo: React.Dispatch<React.SetStateAction<File | null>>;
  audioEnabled: boolean
  selectedTones: Record<ToneType, File | null>;
  setAudioEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedTones: React.Dispatch<React.SetStateAction<Record<ToneType, File | null>>>
  pomodoroSettings: PomodoroSettings
  setPomodoroSettings: React.Dispatch<React.SetStateAction<PomodoroSettings>>;
  hydrationGoal: string;
  setHydrationGoal: React.Dispatch<React.SetStateAction<string>>;
  waterReminderEnabled: boolean;
  setWaterReminderEnabled: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  hydrationTone: File | null;
  setHydrationTone: React.Dispatch<
    React.SetStateAction<File | null>
  >;
};

const SettingsModal = ({
  onClose,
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
  widgetVisibility,
  onToggleWidget,
  importantTabs,
  setImportantTabs,
  shortcuts,
  setShortcuts,
  stations,
  setStations,
  autoPlay,
  setAutoPlay,
  videoUrl,
  setVideoUrl,
  selectedVideo,
  setSelectedVideo,
  audioEnabled,
  selectedTones,
  setAudioEnabled,
  setSelectedTones,
  pomodoroSettings,
  setPomodoroSettings,
  hydrationGoal,
  setHydrationGoal,
  waterReminderEnabled,
  setWaterReminderEnabled,
  hydrationTone,
  setHydrationTone
}: SettingsModalProps) => {
  const [activeTab, setActiveTab] =
    useState<SettingsTab>("appearance");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="settings-modal relative flex h-[80vh] w-[85vw] max-w-5xl flex-col rounded-2xl figma-glass-static text-white"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
      >
        {/* Header */}
        <div className="settings-header z-50 flex w-full flex-row-reverse items-center justify-between border-b border-white/10 p-4">
          <button
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full figma-glass-static text-white"
            aria-label="Close settings"
          >
            <IoMdClose size={16} />
          </button>

          <div className="flex flex-row-reverse items-center gap-2">
            <h2
              id="settings-title"
              className="select-none text-lg font-bold"
            >
              Settings
            </h2>

            <div className="settings-icon flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/15 text-white">
              <FiSettings />
            </div>
          </div>
        </div>

        {/* Sidebar + Content */}
        <div className="mt-0 flex min-h-0 flex-1">

          {/* Sidebar */}
          <SettingsSidebar
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {/* Settings Content */}
          <div className="min-w-0 flex-1 overflow-y-auto px-15 py-7 scrollbar-hide">

            {/* Appearance */}
            {activeTab === "appearance" && (
              <AppearanceSettings
                wallpaper={wallpaper}
                onWallpaperPick={onWallpaperPick}
                onWallpaperReset={onWallpaperReset}
                activeTheme={activeTheme}
                onThemeChange={onThemeChange}
                themeColors={themeColors}
                onThemeColorsChange={onThemeColorsChange}
                themeTextColorIndex={themeTextColorIndex}
                onThemeTextColorChange={onThemeTextColorChange}
                activeFont={activeFont}
                onFontChange={onFontChange}
              />
            )}

            {/* Focus & Reminders */}
            {activeTab === "focusAndReminders" && (
              <FocusAndReminders
                audioEnabled={audioEnabled}
                setAudioEnabled={setAudioEnabled}
                selectedTones={selectedTones}
                setSelectedTones={setSelectedTones}
                pomodoroSettings={pomodoroSettings}
                setPomodoroSettings={setPomodoroSettings}
                hydrationGoal={hydrationGoal}
                setHydrationGoal={setHydrationGoal}
                waterReminderEnabled={waterReminderEnabled}
                setWaterReminderEnabled={setWaterReminderEnabled}
                hydrationTone={hydrationTone}
                setHydrationTone={setHydrationTone}
              />
            )}

            {/* Song Player */}
            {activeTab === "songPlayer" && (
              <SongPlayerSettings
                stations={stations}
                setStations={setStations}
                autoPlay={autoPlay}
                setAutoPlay={setAutoPlay}
                videoUrl={videoUrl}
                setVideoUrl={setVideoUrl}
                selectedVideo={selectedVideo}
                setSelectedVideo={setSelectedVideo}
              />
            )}

            {/* Shortcuts */}
            {activeTab === "shortcuts" && (
              <TaskbarShortcuts
                shortcuts={shortcuts}
                setShortcuts={setShortcuts}
              />
            )}

            {/* Important Tabs */}
            {activeTab === "importantTabs" && (
              <ImportantTabsSettings
                importantTabs={importantTabs}
                setImportantTabs={setImportantTabs}
              />
            )}

            {/* Widget Visibility */}
            {activeTab === "Visibility" && (
              <WidgetVisibility
                widgetVisibility={widgetVisibility}
                onToggleWidget={onToggleWidget}
              />
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
