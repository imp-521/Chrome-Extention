
"use client";

import React, { useRef, useState } from "react";
import { FaMusic } from "react-icons/fa";
import { FiCheck, FiVolume2 } from "react-icons/fi";

const MAX_AUDIO_DURATION = 10; // seconds
const MAX_FILE_SIZE = 1 * 1024 * 1024; // 1 MB

const ALLOWED_AUDIO_TYPES = [
  "audio/mpeg", // MP3
  "audio/wav",   // WAV
  "audio/ogg",   // OGG
];

const DEFAULT_TONES: Record<ToneType, string> = {
  focus: "/sounds/notifications.mp3",
  rest: "/sounds/notifications.mp3",
};

type ToneType = "focus" | "rest";

const FocusSettings = () => {
  const [audioEnabled, setAudioEnabled] = useState(false);

  const [selectedTones, setSelectedTones] = useState<
    Record<ToneType, File | null>
  >({
    focus: null,
    rest: null,
  });

  const [audioErrors, setAudioErrors] = useState<
    Record<ToneType, string | null>
  >({
    focus: null,
    rest: null,
  });

  const focusInputRef = useRef<HTMLInputElement>(null);
  const restInputRef = useRef<HTMLInputElement>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrlRef = useRef<string | null>(null);

  // Handle Local Audio Selection
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    type: ToneType
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    // Reset previous error
    setAudioErrors((prev) => ({
      ...prev,
      [type]: null,
    }));

    // Check File Type
    const allowedExtensions = ["mp3", "wav", "ogg"];
    const extension = file.name.split(".").pop()?.toLowerCase();

    const isAllowedType =
      ALLOWED_AUDIO_TYPES.includes(file.type) ||
      allowedExtensions.includes(extension ?? "");

    if (!isAllowedType) {
      setAudioErrors((prev) => ({
        ...prev,
        [type]: "Only MP3, WAV and OGG files are allowed.",
      }));

      event.target.value = "";
      return;
    }

    // Check File Size
    if (file.size > MAX_FILE_SIZE) {
      setAudioErrors((prev) => ({
        ...prev,
        [type]: "File size must be 1 MB or less.",
      }));

      event.target.value = "";
      return;
    }

    // Check Audio Duration
    const audioUrl = URL.createObjectURL(file);
    const audio = new Audio(audioUrl);

    audio.onloadedmetadata = () => {
      URL.revokeObjectURL(audioUrl);

      if (!Number.isFinite(audio.duration)) {
        setAudioErrors((prev) => ({
          ...prev,
          [type]: "Could not read audio duration.",
        }));
        return;
      }

      if (audio.duration > MAX_AUDIO_DURATION) {
        setAudioErrors((prev) => ({
          ...prev,
          [type]: "Audio duration must be 10 seconds or less.",
        }));
        return;
      }

      // All Validations Passed
      setSelectedTones((prev) => ({
        ...prev,
        [type]: file,
      }));
    };

    audio.onerror = () => {
      URL.revokeObjectURL(audioUrl);

      setAudioErrors((prev) => ({
        ...prev,
        [type]: "Invalid or unsupported audio file.",
      }));
    };

    event.target.value = "";
  };

  // Play Selected Audio
  const handleTestSound = (type: ToneType) => {
    const file = selectedTones[type];

    // Stop Previous Audio
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    // Revoke Previous Object URL
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }

    // Choose Custom or Default Audio
    const audioUrl = file
      ? URL.createObjectURL(file)
      : DEFAULT_TONES[type];

    // Save Object URL only for Custom Audio
    if (file) {
      audioUrlRef.current = audioUrl;
    }

    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    audio.play().catch((error) => {
      console.error("Audio playback failed:", error);

      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = null;
      }

      audioRef.current = null;
    });

    audio.onended = () => {
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = null;
      }

      audioRef.current = null;
    };
  };

  // Open File Picker
  const handleUploadClick = (type: ToneType) => {
    if (type === "focus") {
      focusInputRef.current?.click();
    } else {
      restInputRef.current?.click();
    }
  };

  // Stop Audio When Component Unmounts
  React.useEffect(() => {
    return () => {
      audioRef.current?.pause();

      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
      }
    };
  }, []);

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
            className={`relative h-6 w-11 rounded-full transition-colors ${audioEnabled ? "bg-indigo-400/40" : "bg-white/15"
              }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${audioEnabled ? "left-6" : "left-1"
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

              return (
                <div
                  key={type}
                  className="flex flex-wrap items-center justify-between gap-3"
                >

                  {/* Ringtone Title */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <span className="text-[11px] text-white/60">
                      {isFocus
                        ? "Focus Session Completion Ringtone"
                        : "Rest Session Completion Ringtone"}
                    </span>


                    {audioErrors[type] && (
                      <p className="text-[10px] text-red-400">
                        {audioErrors[type]}
                      </p>
                    )}
                  </div>

                  {/* Audio Controls */}
                  <div className="flex items-center gap-2">

                    <button
                      type="button"
                      className="rounded-full border border-white/30 bg-slate-800/50 px-4 py-2 text-[11px] font-semibold text-white/80 transition hover:bg-white/10"
                    >
                      Default Beep
                    </button>

                    <button
                      type="button"
                      onClick={() => handleUploadClick(type)}
                      className="rounded-full border border-white/20 px-4 py-2 text-[11px] text-white/60 transition hover:bg-white/10"
                    >
                      {selectedFile ? (
                        <div className="flex items-center gap-1">
                          <span>Custom Tone</span>
                          <FiCheck size={14} />
                        </div>
                      ) : (
                        "Upload Tone"
                      )}
                    </button>

                    {/* Hidden File Input */}
                    <input
                      ref={isFocus ? focusInputRef : restInputRef}
                      type="file"
                      accept=".mp3,.wav,.ogg,audio/mpeg,audio/wav,audio/x-wav,audio/ogg"
                      hidden
                      onChange={(event) => handleFileChange(event, type)}
                    />

                    {/* Test Sound Button */}
                    <button
                      type="button"
                      onClick={() => handleTestSound(type)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/60 transition hover:bg-white/10 hover:text-white"
                      title="Test Sound"
                    >
                      <FiVolume2 size={16} />
                    </button>

                  </div>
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
