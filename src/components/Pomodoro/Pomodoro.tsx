"use client";
import React, { useEffect, useState } from "react";
import { FaPlay, FaPause, FaRedoAlt } from "react-icons/fa";
import { MdDragIndicator } from "react-icons/md";
import { RiPauseFill, RiPlayFill, RiRestartLine } from "react-icons/ri";
import { ToneType } from "../Settings/settings.types";

type PomodoroProps = {
  selectedTones: Record<ToneType, File | null>;
  audioEnabled: boolean
}

const Pomodoro = ({ selectedTones, audioEnabled }: PomodoroProps) => {
  const [seconds, setSeconds] = useState(25 * 60);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const [status, setStatus] = useState<"idle" | "running" | "paused">("idle");
  const [mode, setMode] = useState<"focus" | "rest">("focus");

  const handleChangeMode = (changeMode: "focus" | "rest") => {
    setMode(changeMode);
    setStatus("idle");

    const newDuration = changeMode === "focus" ? 25 * 60 : 5 * 60;
    setSeconds(newDuration);
  };

  const handleStart = () => {
    setStatus("running");
  };

  const handlePause = () => {
    setStatus("paused");
  };

  const handleResume = () => {
    setStatus("running");
  };
  const handleReset = () => {
    setStatus("idle");
    const newDuration = mode === "focus" ? 24 * 60 : 5 * 60;
    setSeconds(newDuration);
  };

  const handlePlaySound = (type: ToneType) => {
    if (!audioEnabled) return;

    const file = selectedTones[type];

    const audioUrl = file
      ? URL.createObjectURL(file)
      : "/sounds/notifications.mp3";

    const audio = new Audio(audioUrl);

    audio.play().catch((error) => {
      console.error("Audio playback failed:", error);
    });

    if (file) {
      audio.onended = () => {
        URL.revokeObjectURL(audioUrl);
      };
    }
  };

  useEffect(() => {
    if (status !== "running") return;
    const interval = setInterval(() => {
      setSeconds((prevSeconds) => Math.max(0, prevSeconds - 1));
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, [status]);

  useEffect(() => {
    if (seconds !== 0) return;

    handlePlaySound(mode);

    const nextMode = mode === "focus" ? "rest" : "focus";
    const nextDuration = nextMode === "focus" ? 24 * 60 : 5 * 60;

    setMode(nextMode);
    setSeconds(nextDuration);
    setStatus("idle");
  }, [seconds, mode]);

  return (
    <div className="figma-glass-static relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[26px] px-[20px] py-[13px] text-white select-none">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-white/70 text-xs tracking-wide cursor-grab flex items-center justify-center gap-1.5">
            <MdDragIndicator className="manga-icon text-lg text-white/70" />
            {mode === "focus" ? "Focus" : "Rest"}
          </span>
        </div>
        <div className="pomodoro-mode flex items-center gap-1 rounded-full p-1 backdrop-blur-md">
          <button
            onClick={() => {
              handleChangeMode("focus");
            }}
            className={`manga-no-press rounded-full px-3 py-1 text-xs font-medium ${mode === "focus"
              ? "bg-white/20 text-white shadow-sm"
              : "text-white/60 hover:text-white"
              }`}
          >
            Focus
          </button>
          <button
            onClick={() => {
              handleChangeMode("rest");
            }}
            className={`manga-no-press rounded-full px-3 py-1 text-xs font-medium ${mode === "rest"
              ? "bg-white/20 text-white shadow-sm"
              : "text-white/60 hover:text-white"
              }`}
          >
            Rest
          </button>
        </div>
      </div>

      <div className="manga-clock flex flex-1 items-center justify-center font-heathergreen text-[95px] leading-none tabular-nums pb-0">
        {String(minutes).padStart(2, "0")}:
        {String(remainingSeconds).padStart(2, "0")}
      </div>

      <div className="flex gap-3">
        <button
          onClick={
            status === "running"
              ? handlePause
              : status === "paused"
                ? handleResume
                : handleStart
          }

          className="figma-glass-static flex flex-1 items-center justify-center rounded-full cursor-pointer px-5 py-1 text-sm font-medium text-white"
        >
          <span className="flex items-center gap-2">
            {status === "running" ? (
              <>
                <RiPauseFill />
                Pause
              </>
            ) : status === "paused" ? (
              <>
                <RiPlayFill />
                Resume
              </>
            ) : (
              <>
                <RiPlayFill />
                Start
              </>
            )}
          </span>
        </button>

        <button
          onClick={handleReset}

          className="figma-glass-static flex flex-1 items-center justify-center rounded-full cursor-pointer px-5 py-1 text-sm font-medium text-white gap-2"
        >
          <RiRestartLine /> Reset
        </button>
      </div>
    </div>
  );
};

export default Pomodoro;
