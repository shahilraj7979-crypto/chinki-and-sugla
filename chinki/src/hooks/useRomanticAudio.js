import { useCallback, useEffect, useRef, useState } from "react";
import { loveStoryConfig, formatLoveText } from "../config/loveStoryConfig";
import { ambientMelody } from "../utils/ambientMelody";

export function useRomanticAudio() {
  const { specialSong } = loveStoryConfig;

  const initialSrc = (specialSong.audioSrc || "").trim();
  const [customSrc, setCustomSrc] = useState(initialSrc);
  const [trackTitle, setTrackTitle] = useState(formatLoveText(specialSong.title));
  const [trackArtist, setTrackArtist] = useState(formatLoveText(specialSong.artist));
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.65);
  const [usingSynthFallback, setUsingSynthFallback] = useState(!initialSrc);

  const audioRef = useRef(null);
  const uploadedUrlRef = useRef(null);

  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = volume;
    audioRef.current = audio;

    if (initialSrc) {
      audio.src = initialSrc;
    }

    const onError = () => {
      setUsingSynthFallback(true);
    };

    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeEventListener("error", onError);
      ambientMelody.pause();
      if (uploadedUrlRef.current) {
        URL.revokeObjectURL(uploadedUrlRef.current);
      }
    };
  }, []);

  const playMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!usingSynthFallback && customSrc && audio) {
      try {
        await audio.play();
        ambientMelody.pause();
        setIsPlaying(true);
        return;
      } catch {
        setUsingSynthFallback(true);
      }
    }
    ambientMelody.setVolume(volume);
    ambientMelody.start();
    setIsPlaying(true);
  }, [customSrc, usingSynthFallback, volume]);

  const pauseMusic = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    ambientMelody.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }, [isPlaying, pauseMusic, playMusic]);

  const startAfterInteraction = useCallback(() => {
    if (specialSong.autoPlayAfterIntro) {
      playMusic();
    }
  }, [specialSong.autoPlayAfterIntro, playMusic]);

  const setVolume = useCallback((nextVolume) => {
    const clamped = Math.max(0, Math.min(1, nextVolume));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    ambientMelody.setVolume(clamped);
  }, []);

  const uploadMusicFile = useCallback((file) => {
    if (!file) return;
    if (uploadedUrlRef.current) {
      URL.revokeObjectURL(uploadedUrlRef.current);
    }
    const url = URL.createObjectURL(file);
    uploadedUrlRef.current = url;

    const cleanTitle = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]+/g, " ");
    setCustomSrc(url);
    setTrackTitle(cleanTitle || formatLoveText(specialSong.title));
    setTrackArtist(formatLoveText(specialSong.artist));
    setUsingSynthFallback(false);

    if (audioRef.current) {
      ambientMelody.pause();
      audioRef.current.src = url;
      audioRef.current.load();
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [specialSong.artist, specialSong.title]);

  return {
    isPlaying,
    trackTitle,
    trackArtist,
    volume,
    usingSynthFallback,
    togglePlay,
    playMusic,
    pauseMusic,
    startAfterInteraction,
    setVolume,
    uploadMusicFile,
  };
}
