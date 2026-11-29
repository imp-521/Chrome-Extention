"use client";
import Clock from "@/src/components/Clock/Clock";
import Dashboard from "@/src/components/Dashboard/Dashboard";
import SettingsModal from "@/src/components/Settings/SettingsModal";
import SettingsButton from "@/src/components/SettingsButton/SettingsButton";
import Shortcuts from "@/src/components/Shortcuts/Shortcuts";
import StartButton from "@/src/components/StartButton/StartButton";
import React, { useState } from "react";
import { UI_THEMES } from "@/src/Themes";

type Wallpaper = {
  type: "image" | "video";
  dataUrl: string;
  name: string;
};

const page = () => {
  const [showDashboard, setShowDashboard] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [wallpaper, setWallpaper] = useState<Wallpaper>({
    type: "image",
    dataUrl: "/default-wallpaper.jpg",
    name: "Default Wallpaper",
  });
  const [activeTheme, setActiveTheme] = useState("default");

  const handleWallpaperPick = (fileOrWallpaper: File | Wallpaper) => {
    if (fileOrWallpaper instanceof File) {
      const reader = new FileReader();

      reader.onload = () => {
        setWallpaper({
          type: fileOrWallpaper.type.startsWith("video/") ? "video" : "image",
          dataUrl: String(reader.result),
          name: fileOrWallpaper.name,
        });
      };

      reader.readAsDataURL(fileOrWallpaper);
      return;
    }
    console.log("New wallpaper:", fileOrWallpaper);
    setWallpaper(fileOrWallpaper);
  };

  const handleWallpaperReset = () => {
    setWallpaper({
      type: "image",
      dataUrl: "/default-wallpaper.jpg",
      name: "Default Wallpaper",
    });
  };

  const handleThemeChange = (themeId: string) => {
    setActiveTheme(themeId);

    const selectedTheme = UI_THEMES.find((theme) => theme.id === themeId);

    if (selectedTheme) {
      setWallpaper({
        type: "image",
        dataUrl: selectedTheme.image,
        name: selectedTheme.name,
      });
    }
  };

  return (
    <main
      data-theme={activeTheme}
      className="h-dvh w-full overflow-hidden relative"
    >

      <div className="theme-bg absolute inset-0 z-[1] pointer-events-none" />

      {/* Background image */}
      {wallpaper.type === "image" && (
        <div
          style={{
            backgroundImage: `url('${wallpaper.dataUrl}')`,
          }}
          className="theme-wallpaper absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        />
      )}

      {/* Background video */}
      {wallpaper.type === "video" && (
        <video
          src={wallpaper.dataUrl}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover z-0"
        />
      )}

      {/* Application content */}
      <div className="relative z-10 h-full w-full">
        <Clock isDashboard={showDashboard} />

        {showDashboard ? (
          <Dashboard
            onClose={() => setShowDashboard(false)}
            onSettingsClick={() => setShowSettings(true)}
            activeTheme={activeTheme}
          />
        ) : (
          <>
            <Shortcuts />
            <StartButton onStart={() => setShowDashboard(true)} />
            <SettingsButton onClick={() => setShowSettings(true)} />
          </>
        )}

        {showSettings && (
          <SettingsModal
            onClose={() => setShowSettings(false)}
            wallpaper={wallpaper}
            onWallpaperPick={handleWallpaperPick}
            onWallpaperReset={handleWallpaperReset}
            activeTheme={activeTheme}
            onThemeChange={handleThemeChange}
          />
        )}
      </div>
    </main>
  );
};

export default page;
