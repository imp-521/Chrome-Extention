
"use client";

import React, { useRef, useState } from "react";
import { FiCheck, FiVolume2 } from "react-icons/fi";

type ToneMode = "default" | "custom";

type RemindersSettings = {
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
}

const RemindersSettings = ({hydrationGoal, setHydrationGoal, waterReminderEnabled, setWaterReminderEnabled, hydrationTone, setHydrationTone} : RemindersSettings ) => {

  const [hydrationToneMode, setHydrationToneMode] =
    useState<ToneMode>("default");

  // File Input Ref
  const hydrationInputRef = useRef<HTMLInputElement>(null);

  // Handle Audio File Selection
  const handleHydrationToneChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setHydrationTone(file);
    setHydrationToneMode("custom");

    event.target.value = "";
  };

  // Select Default Beep
  const handleDefaultHydrationTone = () => {
    setHydrationTone(null);
    setHydrationToneMode("default");
  };

  // Test Selected Audio
  const handleTestHydrationSound = () => {
  const audioUrl = hydrationTone
    ? URL.createObjectURL(hydrationTone)
    : "/sounds/notifications.mp3";

  const audio = new Audio(audioUrl);

  audio.play().catch((error) => {
    console.error("Audio playback failed:", error);
  });

  if (hydrationTone) {
    audio.onended = () => {
      URL.revokeObjectURL(audioUrl);
    };
  }
};

  return (
    <div className="figma-glass-static rounded-2xl p-5 shadow-lg">

      {/* Header */}
      <div className="space-y-1.5">
        <h4 className="text-sm font-semibold text-white">
          Water Reminder Settings
        </h4>

        <p className="text-xs text-white/40">
          Customize your daily target hydration goal and sound alert preferences.
        </p>
      </div>

      <div className="my-5 border-t border-white/10" />

      {/* Daily Target Hydration Goal */}
      <div className="flex flex-wrap items-center justify-between gap-3">

        <div className="space-y-1">
          <h5 className="text-xs font-semibold text-white/70">
            Daily Target Hydration Goal
          </h5>

          <p className="text-[11px] text-white/40">
            Select your target daily water intake
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {["2.0 L", "3.0 L", "4.5 L", "6.0 L"].map((goal) => (
            <button
              key={goal}
              type="button"
              onClick={() => setHydrationGoal(goal)}
              className={`rounded-full border px-4 py-2 text-[11px] transition ${hydrationGoal === goal
                  ? "border-white/40 bg-slate-700/70 text-white font-semibold"
                  : "border-white/15 text-white/50 hover:bg-white/10"
                }`}
            >
              {goal}
            </button>
          ))}
        </div>

      </div>

      <div className="my-4 border-t border-white/10" />

      {/* Reminder Sound Notifications */}
      <div className="flex items-center justify-between">

        <div className="space-y-1">
          <h5 className="text-xs font-semibold text-white/70">
            Reminder Sound Notifications
          </h5>

          <p className="text-[11px] text-white/40">
            Chime alert when it’s time to drink water
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setWaterReminderEnabled((prev) => !prev)
          }
          className={`relative h-6 w-11 rounded-full transition-colors ${waterReminderEnabled
              ? "bg-indigo-400/40"
              : "bg-white/15"
            }`}
        >
          <span
            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${waterReminderEnabled ? "left-6" : "left-1"
              }`}
          />
        </button>

      </div>

      {/* Hydration Ringtone */}
      {waterReminderEnabled && (
        <div className="mt-5 border-l-2 border-white/20 pl-4">

          <div className="flex flex-wrap items-center justify-between gap-3">

            <span className="text-[11px] text-white/60">
              Hydration Reminder Alert Ringtone
            </span>

            <div className="flex items-center gap-2">

              {/* Default Beep */}
              <button
                type="button"
                onClick={handleDefaultHydrationTone}
                className={`rounded-full border px-4 py-2 text-[11px] transition ${hydrationToneMode === "default"
                    ? "border-white/40 bg-slate-700/70 text-white font-semibold"
                    : "border-white/20 text-white/60 hover:bg-white/10"
                  }`}
              >
                Default Beep
              </button>

              {/* Upload Tone */}
              <button
                type="button"
                onClick={() => hydrationInputRef.current?.click()}
                className="rounded-full border border-white/20 px-4 py-2 text-[11px] text-white/60 transition hover:bg-white/10"
              >
                {hydrationTone ? (
                  <div className="flex items-center gap-1">
                    <span>Custom Tone</span>
                    <FiCheck size={14} />
                  </div>
                ) : (
                  "Upload Tone"
                )}
              </button>

              <input
                ref={hydrationInputRef}
                type="file"
                accept="audio/*"
                hidden
                onChange={handleHydrationToneChange}
              />

              {/* Test Sound */}
              <button
                type="button"
                onClick={handleTestHydrationSound}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/70 transition hover:bg-white/10"
              >
                <FiVolume2 size={16} />
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default RemindersSettings;
