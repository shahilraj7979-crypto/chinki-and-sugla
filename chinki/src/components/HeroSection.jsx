import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Heart, Sparkles } from "lucide-react";
import { loveStoryConfig, formatLoveText } from "../config/loveStoryConfig";
import "./HeroSection.css";

function BotanicalFlourish({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate stem and golden leaves */}
      <path
        d="M22 158C45 120 75 95 130 58"
        stroke="#cfa55b"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M58 118C44 102 45 84 62 78C68 95 66 108 58 118Z"
        fill="rgba(230, 143, 165, 0.35)"
        stroke="#cfa55b"
        strokeWidth="1"
      />
      <path
        d="M84 96C102 98 114 86 116 70C99 70 88 80 84 96Z"
        fill="rgba(243, 225, 184, 0.45)"
        stroke="#cfa55b"
        strokeWidth="1"
      />
      {/* Layered blush rose blossom */}
      <circle cx="132" cy="54" r="24" fill="rgba(251, 230, 237, 0.85)" stroke="#d96b84" strokeWidth="1" />
      <circle cx="127" cy="49" r="15" fill="rgba(232, 155, 174, 0.55)" />
      <circle cx="136" cy="57" r="11" fill="rgba(201, 91, 120, 0.45)" />
      <circle cx="132" cy="54" r="5" fill="#cfa55b" />
      {/* Secondary bud */}
      <circle cx="96" cy="48" r="10" fill="rgba(244, 205, 217, 0.8)" stroke="#cfa55b" strokeWidth="1" />
      <circle cx="152" cy="86" r="8" fill="rgba(243, 225, 184, 0.7)" stroke="#d96b84" strokeWidth="1" />
    </svg>
  );
}

export default function HeroSection() {
  const { hero, couple } = loveStoryConfig;

  return (
    <section id="hero" className="hero-section">
      <div className="hero-bokeh hero-bokeh-one" aria-hidden="true" />
      <div className="hero-bokeh hero-bokeh-two" aria-hidden="true" />
      <div className="hero-bokeh hero-bokeh-three" aria-hidden="true" />

      <div className="container">
        <motion.div
          className="hero-frame glass-card-strong"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <BotanicalFlourish className="hero-flower hero-flower-tl" />
          <BotanicalFlourish className="hero-flower hero-flower-br" />

          {hero.badge && (
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>{formatLoveText(hero.badge)}</span>
            </motion.div>
          )}

          <p className="hero-for-name">
            For {formatLoveText(couple.herName)}
          </p>

          <h1 className="hero-heading">{formatLoveText(hero.heading)}</h1>

          <p className="hero-subtitle">{formatLoveText(hero.subtitle)}</p>

          <div className="hero-heart-divider" aria-hidden="true">
            <span className="divider-line" />
            <Heart size={18} className="pulse-heart-glow" fill="currentColor" />
            <span className="divider-line" />
          </div>

          <div className="hero-cta-row">
            <a href="#story" className="btn-luxury">
              <span>Begin Our Story</span>
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="#letter" className="btn-champagne">
              <span>Read Your Letter 💌</span>
            </a>
          </div>

          {hero.scrollHint && (
            <p className="hero-scroll-hint">{hero.scrollHint}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
