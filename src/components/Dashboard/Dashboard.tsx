import React from "react";
import { IoIosClose } from "react-icons/io";
import SettingsButton from "../SettingsButton/SettingsButton";
import DashboardGrid from "../DashboardGrid/DashboardGrid";
import type { WidgetVisibilityState } from "@/src/components/Settings/settings.types";
import {TabBundle} from "@/src/components/Settings/settings.types"

type dashboardProps = {
  onClose: () => void;
  onSettingsClick: () => void;
  activeTheme: string;
  widgetVisibility: WidgetVisibilityState;
  setImportantTabs: React.Dispatch<React.SetStateAction<TabBundle[]>>;
  importantTabs: TabBundle[];
};

const Dashboard = ({
  onClose,
  onSettingsClick,
  activeTheme,
  widgetVisibility,
  importantTabs,
  setImportantTabs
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
      />
    </div>
  );
};

export default Dashboard;
