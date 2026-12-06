
"use client";

import React, { useRef, useState } from "react";
import { FaMusic, FaPlay } from "react-icons/fa";

type ToneType = "focus" | "rest";

const FocusSettings = () => {
  const [audioEnabled, setAudioEnabled] = useState(false);

  const [selectedTones, setSelectedTones] = useState<
    Record<ToneType, File | null>
  >({
    focus: null,
    rest: null,
  });

  const [expandedTone, setExpandedTone] = useState<ToneType | null>(null);

  const focusInputRef = useRef<HTMLInputElement>(null);
  const restInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    type: ToneType
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setSelectedTones((prev) => ({
      ...prev,
      [type]: file,
    }));

    setExpandedTone(type);
  };

  const handleTestSound = (type: ToneType) => {
    const file = selectedTones[type];

    if (!file) return;

    const audioUrl = URL.createObjectURL(file);
    const audio = new Audio(audioUrl);

    audio.play();

    audio.onended = () => {
      URL.revokeObjectURL(audioUrl);
    };
  };

  const handleUploadClick = (type: ToneType) => {
    setExpandedTone((prev) => (prev === type ? null : type));

    if (type === "focus") {
      focusInputRef.current?.click();
    } else {
      restInputRef.current?.click();
    }
  };

  return (
    <div className="w-full flex flex-col gap-5">

      {/* Focus Timer Settings */}
      <div className="figma-glass-static rounded-2xl p-5 shadow-lg">
        <div className="space-y-1.5">
          <h4 className="text-sm font-semibold text-white">
            Focus Timer Settings
          </h4>

          <p className="max-w-xl text-xs leading-5 text-white/55">
            Configure audio alerts and completion ringtones for Focus and Rest
            pomodoro sessions.
          </p>
        </div>

        <div className="my-5 border-t border-white/10" />

        {/* Audio Toggle */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h5 className="text-xs font-semibold text-white/80">
              Audio Sound Alerts
            </h5>
            <p className="text-[11px] text-white/40">
              Play ringtone when timer session completes
            </p>
          </div>

          <button
            type="button"
            onClick={() => setAudioEnabled((prev) => !prev)}
            className={`relative h-6 w-11 rounded-full transition-colors ${
              audioEnabled ? "bg-indigo-400/40" : "bg-white/15"
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                audioEnabled ? "left-6" : "left-1"
              }`}
            />
          </button>
        </div>

        {/* Ringtone Settings */}
        {audioEnabled && (
          <div className="mt-5 ml-0 border-l-2 border-white/20 pl-4 space-y-4">
            {(["focus", "rest"] as ToneType[]).map((type) => {
              const isFocus = type === "focus";
              const selectedFile = selectedTones[type];
              const isExpanded = expandedTone === type;

              return (
                <div key={type} className="space-y-3">
                  {/* Ringtone Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] text-white/60">
                      {isFocus
                        ? "Focus Session Completion Ringtone"
                        : "Rest Session Completion Ringtone"}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="rounded-full border border-white/30 bg-slate-800/50 px-4 py-2 text-[11px] font-semibold text-white/80 hover:bg-white/10 transition"
                      >
                        Default Beep
                      </button>

                      <button
                        type="button"
                        onClick={() => handleUploadClick(type)}
                        className="rounded-full border border-white/20 px-4 py-2 text-[11px] text-white/60 hover:bg-white/10 transition"
                      >
                        Upload Tone
                      </button>

                      <input
                        ref={isFocus ? focusInputRef : restInputRef}
                        type="file"
                        accept="audio/*"
                        hidden
                        onChange={(event) => handleFileChange(event, type)}
                      />
                    </div>
                  </div>

                  {/* Expanded Upload Section */}
                  {isExpanded && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/20 p-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <span><FaMusic className="text-white/50" /></span>

                        <span className="truncate text-[11px] text-white/70">
                          {selectedFile
                            ? selectedFile.name
                            : "No audio file selected"}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={!selectedFile}
                        onClick={() => handleTestSound(type)}
                        className="rounded-full bg-white/15 px-4 py-2 text-[11px] font-semibold text-white transition hover:bg-white/25 disabled:cursor-not-allowed disabled:opacity-30 flex gap-2 items-center"
                      >
                        <FaPlay className="text-white/70" size={10} /> Test Sound
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default FocusSettings;
