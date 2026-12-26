"use client";

import React, { useEffect, useRef, useState } from "react";
import { FiVideo, FiFolder, FiTrash2 } from "react-icons/fi";
import { DEFAULT_STATIONS, Station } from "./settings.types";

type SongPlayerSettingsProps = {
  stations: Station[];
  setStations: React.Dispatch<React.SetStateAction<Station[]>>;
  autoPlay: boolean;
  setAutoPlay: React.Dispatch<React.SetStateAction<boolean>>;
  videoUrl: string;
  setVideoUrl: React.Dispatch<React.SetStateAction<string>>;
  selectedVideo: File | null;
  setSelectedVideo: React.Dispatch<React.SetStateAction<File | null>>;
}

const SongPlayerSettings = ({ stations, setStations, autoPlay, setAutoPlay, videoUrl, setVideoUrl, setSelectedVideo, selectedVideo }: SongPlayerSettingsProps) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  // File Input Ref
  const videoInputRef = useRef<HTMLInputElement>(null);

  // Handle Video URL Change
  const handleVideoUrlChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVideoUrl(event.target.value);
    setSelectedVideo(null);
  };

  // Handle Local Video Selection
  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setSelectedVideo(file);
    setVideoUrl("");

    event.target.value = "";
  };

  // Handle Station Changes
  const handleStationChange = (
    id: number,
    field: "name" | "url",
    value: string,
  ) => {
    setStations((prev) =>
      prev.map((station) =>
        station.id === id ? { ...station, [field]: value } : station,
      ),
    );
  };

  // Delete Station
  const handleDeleteStation = (id: number) => {
    setStations((prev) => prev.filter((station) => station.id !== id));
  };

  // Reset Default Stations
  const handleResetStations = () => {
    setStations(DEFAULT_STATIONS);
  };

  useEffect(() => {
    if (!selectedVideo) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(selectedVideo);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [selectedVideo]);

  return (
    <div className="w-full flex flex-col gap-5">
      {/* Header */}
      <div>
        <h3 className="font-bold">Song Player Settings</h3>
      </div>

      {/* Song Player Card */}
      <div className="figma-glass-static rounded-2xl p-5 shadow-lg">
        {/* Card Header */}
        <div className="space-y-1.5">
          <h4 className="text-sm font-semibold text-white">
            Song Player Settings
          </h4>

          <p className="text-xs leading-5 text-white/40">
            24/7 Lofi live streaming radio from dedicated servers. Use Next/Prev
            controls to switch streaming services, or upload a custom video for
            the player container.
          </p>
        </div>

        <div className="my-5 border-t border-white/10" />

        {/* Custom Video / GIF Background */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <FiVideo className="text-white/40" />

            <h5 className="text-xs font-semibold text-white/70">
              Custom Video / GIF Background
            </h5>
          </div>

          <p className="text-[11px] leading-5 text-white/40">
            Upload a video/GIF file (.mp4, .webm, .gif) or paste an online video
            / GIF link to display inside the Song Player container.
          </p>

          {/* Video URL Input */}
          <input
            type="text"
            value={videoUrl}
            onChange={handleVideoUrlChange}
            placeholder="Paste direct video URL or .gif link (e.g. https://.../lofi.mp4)"
            className="w-full rounded-2xl bg-black/40 px-4 py-3 text-xs text-white outline-none placeholder:text-white/30 focus:ring-1 focus:ring-white/20"
          />

          {/* Upload Button */}
          <button
            type="button"
            onClick={() => videoInputRef.current?.click()}
            className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs font-semibold text-white/70 transition hover:bg-white/15"
          >
            <FiFolder size={14} />
            Upload Local Video / GIF File
          </button>

          {/* Hidden File Input */}
          <input
            ref={videoInputRef}
            type="file"
            accept="video/mp4,video/webm,image/gif"
            hidden
            onChange={handleVideoUpload}
          />

          {selectedVideo && previewUrl && (
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">

              {/* Video Preview */}
              <div className="h-12 w-20 shrink-0 overflow-hidden rounded-xl bg-black/30">
                {selectedVideo.type === "image/gif" ? (
                  <img
                    src={previewUrl}
                    alt="GIF Preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <video
                    src={previewUrl}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              {/* File Information */}
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-xs font-medium text-white/70">
                    {selectedVideo.name}
                  </p>

                  <span className="shrink-0 rounded-md bg-white/10 px-2 py-1 text-[9px] text-white/40">
                    LOCAL FILE
                  </span>
                </div>

                <p className="text-[10px] text-white/40">
                  {selectedVideo.type === "image/gif" ? "GIF File" : "Local File Upload"}
                </p>
              </div>

              {/* Remove Button */}
              <button
                type="button"
                onClick={() => {
                  setSelectedVideo(null);

                  if (videoInputRef.current) {
                    videoInputRef.current.value = "";
                  }
                }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/40 transition hover:bg-red-500/10 hover:text-red-400"
              >
                <FiTrash2 size={15} />
              </button>

            </div>
          )}

          <div className="my-5 border-t border-white/10" />

          {/* Manage Stations */}
          <div className="space-y-4">
            {/* Stations Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <FiVideo className="text-white/40" />

                  <h5 className="text-xs font-semibold text-white/70">
                    Manage 24/7 Lofi Live Stream Stations
                  </h5>
                </div>

                <p className="text-[11px] leading-5 text-white/40">
                  Edit station names, badge labels, or audio stream URLs. Click
                  Next/Prev in the player to cycle through them.
                </p>
              </div>

              {/* Reset Button */}
              <button
                type="button"
                onClick={handleResetStations}
                className="text-[11px] text-white/50 underline transition hover:text-white"
              >
                Reset Default Stations
              </button>
            </div>

            {/* Station List */}
            <div className="space-y-3">
              {stations.map((station, index) => (
                <div
                  key={station.id}
                  className="flex flex-wrap items-center gap-2 rounded-2xl bg-black/30 p-2.5"
                >
                  {/* Station Number */}
                  <div className="flex h-9 min-w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-2 text-[11px] font-semibold text-white/60">
                    #{index + 1}
                  </div>

                  {/* Station Name */}
                  <input
                    type="text"
                    value={station.name}
                    onChange={(event) =>
                      handleStationChange(station.id, "name", event.target.value)
                    }
                    placeholder="Station Name"
                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/40 px-3 py-3 text-[11px] text-white outline-none placeholder:text-white/30 focus:border-white/30"
                  />

                  {/* Stream URL */}
                  <input
                    type="text"
                    value={station.url}
                    onChange={(event) =>
                      handleStationChange(station.id, "url", event.target.value)
                    }
                    placeholder="Audio Stream URL"
                    className="min-w-0 flex-[1.1] rounded-xl border border-white/10 bg-black/40 px-3 py-3 text-[11px] text-white outline-none placeholder:text-white/30 focus:border-white/30"
                  />

                  {/* Delete Station */}
                  <button
                    type="button"
                    onClick={() => handleDeleteStation(station.id)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 text-white/40 transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              ))}

              {stations.length === 0 && (
                <p className="rounded-xl bg-black/20 p-4 text-center text-xs text-white/40">
                  No stations available.
                </p>
              )}
            </div>
          </div>

          <div className="my-5 border-t border-white/10" />

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h5 className="text-xs font-semibold text-white/70">
                Auto-Play Lofi Stream
              </h5>
              <p className="text-[11px] text-white/40">
                Automatically start streaming music when dashboard opens
              </p>
            </div>

            <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              className={`relative h-6 w-11 rounded-full transition-colors ${autoPlay ? "bg-indigo-400/40" : "bg-white/15"
                }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${autoPlay ? "left-6" : "left-1"
                  }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SongPlayerSettings;
