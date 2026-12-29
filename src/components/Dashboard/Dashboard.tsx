import React from "react";
import { IoIosClose } from "react-icons/io";
import SettingsButton from "../SettingsButton/SettingsButton";
import DashboardGrid from "../DashboardGrid/DashboardGrid";
import type { PomodoroSettings, Station, ToneType, WidgetVisibilityState } from "@/src/components/Settings/settings.types";
import { TabBundle } from "@/src/components/Settings/settings.types"

type dashboardProps = {
  onClose: () => void;
  onSettingsClick: () => void;
  activeTheme: string;
  widgetVisibility: WidgetVisibilityState;
  setImportantTabs: React.Dispatch<React.SetStateAction<TabBundle[]>>;
  importantTabs: TabBundle[];
  stations: Station[];
  autoPlay: boolean;
  videoUrl: string;
  selectedVideo: File | null;
  selectedTones: Record<ToneType, File | null>;
  audioEnabled: boolean
  pomodoroSetting: PomodoroSettings
  hydrationGoal: string;
  waterReminderEnabled: boolean;
  hydrationTone: File | null;
  setWaterReminderEnabled: React.Dispatch<
    React.SetStateAction<boolean>>;
};

const Dashboard = ({
  onClose,
  onSettingsClick,
  activeTheme,
  widgetVisibility,
  importantTabs,
  setImportantTabs,
  stations,
  autoPlay,
  videoUrl,
  selectedVideo,
  selectedTones,
  audioEnabled,
  pomodoroSetting,
  hydrationGoal,
  waterReminderEnabled,
  hydrationTone,
  setWaterReminderEnabled
}: dashboardProps) => {
  return (
    <div className="w-full h-full relative">
      <SettingsButton onClick={onSettingsClick} />
      <button
        onClick={onClose}
        className="w-12 h-12 figma-glass-static flex items-center justify-center rounded-full bg-white/20 text-white absolute right-20 top-5 cursor-pointer"
      >
        <IoIosClose size={30} />
      </button>
      <DashboardGrid
        activeTheme={activeTheme}
        widgetVisibility={widgetVisibility}
        importantTabs={importantTabs}
        setImportantTabs={setImportantTabs}
        stations={stations}
        autoPlay={autoPlay}
        videoUrl={videoUrl}
        selectedVideo={selectedVideo}
        audioEnabled={audioEnabled}
        selectedTones={selectedTones}
        pomodoroSetting={pomodoroSetting}
        hydrationGoal={hydrationGoal}
        waterReminderEnabled={waterReminderEnabled}
        hydrationTone={hydrationTone}
        setWaterReminderEnabled={setWaterReminderEnabled}
      />
    </div>
  );
};

export default Dashboard;
