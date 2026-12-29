"use client";
import Clock from "@/src/components/Clock/Clock";
import Dashboard from "@/src/components/Dashboard/Dashboard";
import SettingsModal from "@/src/components/Settings/SettingsModal";
import SettingsButton from "@/src/components/SettingsButton/SettingsButton";
import Shortcuts from "@/src/components/Shortcuts/Shortcuts";
import StartButton from "@/src/components/StartButton/StartButton";
import React, { useEffect, useState } from "react";
import { UI_THEMES } from "@/src/Themes";
import { BarLoader } from "react-spinners";
import {
  DEFAULT_BUNDLES,
  DEFAULT_POMODORO_SETTINGS,
  DEFAULT_STATIONS,
  PomodoroSettings,
  Station,
  ToneType,
  type TabBundle,
  type WidgetVisibilityState,
} from "@/src/components/Settings/settings.types";
import { storageGet, storageSet } from "@/src/utils/storage";
import {
  DEFAULT_SHORTCUTS,
  type Shortcut,
} from "@/src/components/Settings/settings.types";
import { getAudio } from "@/src/utils/audioDB";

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
  const [accentColor, setAccentColor] = useState<string[]>([
    "#E8D5FF",
    "#B794F4",
    "#805AD5",
    "#44337A",
  ]);
  const [themeTextColorIndex, setThemeTextColorIndex] = useState<number>(2);
  const [isThemeLoading, setIsThemeLoading] = useState(false);
  const [activeFont, setActiveFont] = useState("Outfit");
  const [widgetVisibility, setWidgetVisibility] =
    useState<WidgetVisibilityState>({
      focus: true,
      water: true,
      song: true,
      todo: true,
      "important-tabs": true,
      "time-boxing": true,
      streak: true,
    });
  const [importantTabs, setImportantTabs] =
    useState<TabBundle[]>(DEFAULT_BUNDLES);
  const [isImportantTabsLoaded, setIsImportantTabsLoaded] = useState(false);
  const [songSettingsLoaded, setSongSettingsLoaded] = useState(false);
  const [isWidgetVisibilityLoaded, setIsWidgetVisibilityLoaded] =
    useState(false);
  const [shortcuts, setShortcuts] = useState<Shortcut[]>(DEFAULT_SHORTCUTS);
  const [shortcutsLoaded, setShortcutsLoaded] = useState(false);
  const [stations, setStations] = useState<Station[]>(DEFAULT_STATIONS);
  const [autoPlay, setAutoPlay] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [selectedVideo, setSelectedVideo] = useState<File | null>(null);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [selectedTones, setSelectedTones] = useState<
    Record<ToneType, File | null>
  >({
    focus: null,
    rest: null,
  });
  const [pomodoroSettings, setPomodoroSettings] =
    useState<PomodoroSettings>(DEFAULT_POMODORO_SETTINGS);
  const [isPomodoroLoaded, setIsPomodoroLoaded] = useState(false);
  const [hydrationGoal, setHydrationGoal] = useState("2.0 L");
  const [waterReminderEnabled, setWaterReminderEnabled] =
    useState(false);
  const [hydrationTone, setHydrationTone] =
    useState<File | null>(null);

  useEffect(() => {
    const loadAudioFiles = async () => {
      try {
        const focusFile = await getAudio("focus");
        const restFile = await getAudio("rest");

        setSelectedTones({
          focus: focusFile ?? null,
          rest: restFile ?? null,
        });
      } catch (error) {
        console.error("Failed to load audio files:", error);
      }
    };

    loadAudioFiles();
  }, []);

  useEffect(() => {
    const loadPomodoroSettings = async () => {
      const savedSettings = await storageGet("pomodoroSettings");
      const savedAudioEnabled = await storageGet("audioEnabled");

      setAudioEnabled(savedAudioEnabled ?? true);

      if (
        savedSettings &&
        typeof savedSettings === "object" &&
        "focusDuration" in savedSettings &&
        "shortBreakDuration" in savedSettings &&
        "longBreakDuration" in savedSettings &&
        "longBreakInterval" in savedSettings &&
        "autoStartBreaks" in savedSettings &&
        "autoStartFocus" in savedSettings
      ) {
        setPomodoroSettings({
          ...DEFAULT_POMODORO_SETTINGS,
          ...savedSettings,
        });
      }

      setIsPomodoroLoaded(true);
    };

    loadPomodoroSettings();
  }, []);

  useEffect(() => {
    if (!isPomodoroLoaded) return;

    storageSet("audioEnabled", audioEnabled);
    storageSet("pomodoroSettings", pomodoroSettings);
  }, [pomodoroSettings, isPomodoroLoaded, audioEnabled]);

  useEffect(() => {
    const loadSongSettings = async () => {
      const savedStations = await storageGet("stations");
      const savedAutoPlay = await storageGet("autoPlay");
      const savedVideoUrl = await storageGet("videoUrl");

      if (Array.isArray(savedStations)) {
        setStations(savedStations as Station[]);
      }

      if (typeof savedAutoPlay === "boolean") {
        setAutoPlay(savedAutoPlay);
      }

      if (typeof savedVideoUrl === "string") {
        setVideoUrl(savedVideoUrl);
      }

      setSongSettingsLoaded(true);
    };

    loadSongSettings();
  }, []);

  useEffect(() => {
    if (!songSettingsLoaded) return;

    storageSet("stations", stations);
    storageSet("autoPlay", autoPlay);
    storageSet("videoUrl", videoUrl);
  }, [stations, autoPlay, videoUrl, songSettingsLoaded]);

  useEffect(() => {
    const loadShortcuts = async () => {
      const savedShortcuts = await storageGet("shortcuts");

      if (Array.isArray(savedShortcuts)) {
        setShortcuts(savedShortcuts as Shortcut[]);
      }

      setShortcutsLoaded(true);
    };

    loadShortcuts();
  }, []);

  useEffect(() => {
    if (!shortcutsLoaded) return;

    storageSet("shortcuts", shortcuts);
  }, [shortcuts, shortcutsLoaded]);




  const handleToggleWidget = (id: keyof WidgetVisibilityState) => {
    setWidgetVisibility((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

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
    const selectedTheme = UI_THEMES.find((theme) => theme.id === activeTheme);

    if (selectedTheme) {
      setWallpaper({
        type: "image",
        dataUrl: selectedTheme.image,
        name: selectedTheme.name,
      });
    }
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

  const themeChange = async (nextTheme: string) => {
    if (nextTheme === activeTheme) return;

    setIsThemeLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 400));

    handleThemeChange(nextTheme);

    setIsThemeLoading(false);
  };

  // saving important tabs information
  useEffect(() => {
    const loadImportantTabs = async () => {
      const savedTabs = await storageGet("importantTabs");

      if (Array.isArray(savedTabs)) {
        setImportantTabs(savedTabs as TabBundle[]);
      }

      setIsImportantTabsLoaded(true);
    };

    loadImportantTabs();
  }, []);

  useEffect(() => {
    if (!isImportantTabsLoaded) return;

    storageSet("importantTabs", importantTabs);
  }, [importantTabs, isImportantTabsLoaded]);

  // saving vidget visibility 
  useEffect(() => {
    const loadWidgetVisibility = async () => {
      const savedVisibility = await storageGet("widgetVisibility");

      if (
        savedVisibility &&
        typeof savedVisibility === "object" &&
        !Array.isArray(savedVisibility)
      ) {
        setWidgetVisibility({
          ...widgetVisibility,
          ...savedVisibility,
        });
      }

      setIsWidgetVisibilityLoaded(true);
    };

    loadWidgetVisibility();
  }, []);

  useEffect(() => {
    if (!isWidgetVisibilityLoaded) return;

    storageSet("widgetVisibility", widgetVisibility);
  }, [widgetVisibility, isWidgetVisibilityLoaded]);

  return (
    <main
      data-theme={activeTheme}
      style={{ "--theme-accent": accentColor } as React.CSSProperties}
      className="h-dvh w-full overflow-hidden relative"
    >
      {isThemeLoading && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90">
          <BarLoader color="#ffffff" width={110} height={3} />
        </div>
      )}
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
            widgetVisibility={widgetVisibility}
            importantTabs={importantTabs}
            setImportantTabs={setImportantTabs}
            stations={stations}
            autoPlay={autoPlay}
            videoUrl={videoUrl}
            selectedVideo={selectedVideo}
            audioEnabled={audioEnabled}
            selectedTones={selectedTones}
            pomodoroSetting={pomodoroSettings}
            hydrationGoal={hydrationGoal}
            waterReminderEnabled={waterReminderEnabled}
            hydrationTone={hydrationTone}
            setWaterReminderEnabled={setWaterReminderEnabled}
          />
        ) : (
          <>
            <Shortcuts shortcuts={shortcuts} />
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
            onThemeChange={themeChange}
            themeColors={accentColor}
            onThemeColorsChange={setAccentColor}
            themeTextColorIndex={themeTextColorIndex}
            onThemeTextColorChange={setThemeTextColorIndex}
            activeFont={activeFont}
            onFontChange={setActiveFont}
            widgetVisibility={widgetVisibility}
            onToggleWidget={handleToggleWidget}
            importantTabs={importantTabs}
            setImportantTabs={setImportantTabs}
            shortcuts={shortcuts}
            setShortcuts={setShortcuts}
            stations={stations}
            setStations={setStations}
            autoPlay={autoPlay}
            setAutoPlay={setAutoPlay}
            videoUrl={videoUrl}
            setVideoUrl={setVideoUrl}
            selectedVideo={selectedVideo}
            setSelectedVideo={setSelectedVideo}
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
      </div>
    </main>
  );
};

export default page;
