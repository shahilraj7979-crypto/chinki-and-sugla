import React, { useRef, useState } from "react";
import { Disc3, Minus, Music, Pause, Play, Upload, Volume2, VolumeX } from "lucide-react";
import "./SpecialSongBar.css";

export default function SpecialSongBar({ music }) {
  const [collapsed, setCollapsed] = useState(false);
  const fileInputRef = useRef(null);

  return (
    <aside className="special-song-dock" aria-label="Special song player">
      {collapsed ? (
        <button
          type="button"
          className={`special-song-mini-fab ${music.isPlaying ? "is-playing" : ""}`}
          onClick={() => setCollapsed(false)}
          aria-label="Expand A Special Song For A Special Lady player"
          title="A Special Song For A Special Lady"
        >
          <Disc3 size={20} className={music.isPlaying ? "spin-disc" : ""} aria-hidden="true" />
          <span>Special Song</span>
        </button>
      ) : (
        <div className="special-song-pill glass-card-strong">
          <div className="special-song-left">
            <div className={`special-song-disc ${music.isPlaying ? "spin-disc" : ""}`} aria-hidden="true">
              <Music size={16} />
            </div>
            <div className="special-song-meta">
              <p className="special-song-title">{music.trackTitle}</p>
              <p className="special-song-sub">
                {music.trackArtist} • {music.isPlaying ? "Playing" : "Paused"}
              </p>
            </div>
          </div>

          <div className="special-song-controls">
            <button
              type="button"
              className="song-ctrl-btn song-play-btn"
              onClick={music.togglePlay}
              aria-label={music.isPlaying ? "Pause special song" : "Play special song"}
            >
              {music.isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="song-ctrl-btn"
              onClick={() => music.setVolume(music.volume > 0 ? 0 : 0.65)}
              aria-label={music.volume === 0 ? "Unmute song" : "Mute song"}
              title={music.volume === 0 ? "Unmute" : "Mute"}
            >
              {music.volume === 0 ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) music.uploadMusicFile(file);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              className="song-ctrl-btn"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload your special MP3 song"
              title="Upload your own MP3 song"
            >
              <Upload size={14} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="song-ctrl-btn"
              onClick={() => setCollapsed(true)}
              aria-label="Minimize music player"
              title="Minimize"
            >
              <Minus size={14} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
