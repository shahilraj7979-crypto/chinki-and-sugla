import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { loveStoryConfig, formatLoveText } from "../config/loveStoryConfig";
import "./CinematicIntro.css";

export default function CinematicIntro({ onEnter }) {
  const { intro } = loveStoryConfig;

  return (
    <motion.section
      className="cinematic-intro"
      aria-label="Welcome screen"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: "blur(8px)",
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      }}
    >
      <div className="intro-glow-orb intro-glow-left" aria-hidden="true" />
      <div className="intro-glow-orb intro-glow-right" aria-hidden="true" />

      <div className="intro-sparkles" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, idx) => (
          <span
            key={idx}
            className="intro-sparkle-dot"
            style={{
              left: `${(idx * 17 + 8) % 92}%`,
              top: `${(idx * 23 + 11) % 88}%`,
              animationDelay: `${(idx * 0.45).toFixed(2)}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        className="intro-card"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="intro-eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          <span>{formatLoveText(intro.eyebrow)}</span>
          <Sparkles size={14} aria-hidden="true" />
        </p>

        <div className="intro-heart-stage" aria-hidden="true">
          <div className="intro-heart-halo" />
          <div className="intro-heart-ring" />
          <svg
            className="intro-heart-svg pulse-heart-glow"
            viewBox="0 0 64 64"
            width="92"
            height="92"
          >
            <defs>
              <linearGradient id="introHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f9d8e2" />
                <stop offset="45%" stopColor="#e67591" />
                <stop offset="100%" stopColor="#9c2341" />
              </linearGradient>
            </defs>
            <path
              d="M32 56.5C30.8 56.5 29.7 56.1 28.8 55.3C14.7 43.2 6 34.4 6 22.8C6 13.7 13.1 7 21.8 7C26.7 7 30.1 9.2 32 12.1C33.9 9.2 37.3 7 42.2 7C50.9 7 58 13.7 58 22.8C58 34.4 49.3 43.2 35.2 55.3C34.3 56.1 33.2 56.5 32 56.5Z"
              fill="url(#introHeartGrad)"
              stroke="#f3e1b8"
              strokeWidth="1.6"
            />
          </svg>
        </div>

        <h1 className="intro-heading">{formatLoveText(intro.heading)}</h1>
        <p className="intro-subtext">{formatLoveText(intro.subtext)}</p>

        <motion.button
          type="button"
          className="intro-cta-btn"
          onClick={onEnter}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <span>{formatLoveText(intro.buttonText)}</span>
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
