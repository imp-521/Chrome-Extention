import React, { useEffect, useRef, useState } from "react";
import { MdDragIndicator } from "react-icons/md";
import {
  RiPauseFill,
  RiPlayFill,
  RiRadioLine,
  RiSkipBackFill,
  RiSkipForwardFill,
} from "react-icons/ri";
import { Station } from "../Settings/settings.types";
import { FiLoader } from "react-icons/fi";

type SongPlayerProps = {
  stations: Station[];
  autoPlay: boolean;
  videoUrl: string;
  selectedVideo: File | null;
}

const SongPlayer = ({ stations, autoPlay, videoUrl, selectedVideo }: SongPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isBuffering, setIsBuffering] = useState(false);
  const [stationIndex, setStationIndex] = useState(0);
  const activeStation = stations[stationIndex];
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);

  useEffect(() => {
    if (selectedVideo) {
      const objectUrl = URL.createObjectURL(selectedVideo);

      setVideoSrc(objectUrl);

      return () => {
        URL.revokeObjectURL(objectUrl);
      };
    }

    setVideoSrc(videoUrl || null);
  }, [selectedVideo, videoUrl]);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Audio playback failed:", error);
      }
    }
  };

  const nextStation = () => {
    setStationIndex((prevIndex) => {
      return (prevIndex + 1) % stations.length;
    });
  };

  const previousStation = () => {
    setStationIndex((prevIndex) => {
      return (prevIndex - 1 + stations.length) % stations.length;
    });
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;

    audio.pause();
    audio.src = activeStation.url;
    audio.load();

    if (isPlaying) {
      audio.play().catch((error) => {
        if (cancelled) return;

        if (error.name === "AbortError") return;

        console.error("Audio playback failed:", error);
        setIsPlaying(false);
      });
    }

    return () => {
      cancelled = true;
    };
  }, [activeStation, isPlaying]);

  return (
    <div className="figma-glass-static rounded-[26px] px-4 py-3 text-white font-gilroy-medium w-full h-full select-none flex flex-col shadow-2xl relative overflow-hidden">
      <audio
        ref={audioRef}
        preload="none"
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => setIsBuffering(false)}
        onCanPlay={() => setIsBuffering(false)}
        onPause={() => setIsBuffering(false)}
        onError={() => {
          setIsBuffering(false);
          setIsPlaying(false);
        }}
      />

      {/* header */}
      <div className="w-full flex items-center justify-between relative z-10 mb-3">
        {/* left */}
        <div className="flex items-center gap-1.5 cursor-grab">
          <MdDragIndicator className="text-white/50 text-xl manga-icon" />
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-wide">
              Lofi Radio
            </span>

            <span className="text-[10px] text-white/50 tracking-wider">
              24/7 LIVE STREAM
            </span>
          </div>
        </div>
        {/* right */}
        <div
          style={{ backgroundColor: "#0F172A" }}
          className="flex items-center gap-1.5 rounded-ful px-2.5 py-1 rounded-full"
        >
          <RiRadioLine
            className={`text-xs ${isBuffering
              ? "text-amber-400"
              : isPlaying
                ? "text-green-400"
                : "text-slate-400"
              }`}
          />
          <span
            className={`manga-text-white text-[10px] font-semibold tracking-wider ${isBuffering
              ? "text-amber-400"
              : isPlaying
                ? "text-green-400"
                : "text-slate-400"
              }`}
          >
            {isBuffering ? "BUFFERING" : isPlaying ? "LIVE" : "PAUSED"}
          </span>
        </div>
      </div>

      {/* main section of music player */}

      <div className="flex-1 w-full flex gap-3 relative z-10 min-h-0">
        {/* left */}
        <div className="flex-1 relative rounded-2xl overflow-hidden bg-black/30 min-w-0">
          {videoSrc ? (
            videoSrc.endsWith(".gif") ? (
              <img
                src={videoSrc}
                alt="Song Player Background"
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <video
                src={videoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            )
          ) : (
            <>
              <div
                className={`absolute inset-0 bg-linear-to-br ${activeStation.gradient}`}
              />
              <img
                src="/song_album_cover.png"
                alt="Lofi Background"
                className="absolute inset-0 w-full h-full object-cover opacity-16"
              />
              <div className="absolute inset-0 bg-black/30" />
            </>
          )}
        </div>

        {/* right */}
        <div className="w-[110px] shrink-0 flex flex-col items-center justify-center gap-2">
          <div className="text-center">
            <p className="text-sm font-semibold text-white">
              {activeStation.name}
            </p>

            <p className="text-[10px] text-white/50 mt-1">
              {activeStation.provider}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2">
            <button
              onClick={previousStation}
              className="figma-glass-static w-7 h-7 flex items-center justify-center text-white/70 hover:text-white rounded-full"
            >
              <RiSkipBackFill className="text-sm" />
            </button>
            <button
              onClick={togglePlay}
              disabled={isBuffering}
              className="figma-glass-static w-10 h-10 rounded-full text-white flex items-center justify-center"
            >
              {isBuffering ? (
                <FiLoader className="text-xl animate-spin" />
              ) : isPlaying ? (
                <RiPauseFill className="text-xl" />
              ) : (
                <RiPlayFill className="text-xl" />
              )}
            </button>

            <button
              onClick={nextStation}
              className="figma-glass-static w-7 h-7 flex items-center justify-center text-white/70 hover:text-white rounded-full"
            >
              <RiSkipForwardFill className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SongPlayer;
