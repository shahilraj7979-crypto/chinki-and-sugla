import React, { useState } from "react";
import { Heart, Music, Pause, Play, Sparkles, Menu, X } from "lucide-react";
import { loveStoryConfig, formatLoveText } from "../config/loveStoryConfig";
import "./Navbar.css";

const NAV_LINKS = [
  { href: "#story", label: "Our Story" },
  { href: "#memories", label: "Memories" },
  { href: "#letter", label: "Love Letter" },
  { href: "#notes", label: "Open When" },
  { href: "#secret", label: "Secret" },
];

export default function Navbar({
  isMusicPlaying,
  onToggleMusic,
  petalsPaused,
  onTogglePetals,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="glass-nav container" aria-label="Main navigation">
        <a href="#hero" className="nav-brand">
          <span className="nav-brand-icon" aria-hidden="true">
            <Heart size={16} fill="currentColor" />
          </span>
          <span className="nav-brand-text">
            {formatLoveText("[HER NAME] & [MY NAME]")}
          </span>
        </a>

        <ul className="nav-links-desktop">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="nav-icon-pill"
            onClick={onTogglePetals}
            aria-label={petalsPaused ? "Resume floating petals" : "Pause floating petals"}
            title={petalsPaused ? "Resume floating petals" : "Pause floating petals"}
          >
            <Sparkles size={15} aria-hidden="true" />
            <span className="nav-pill-label">{petalsPaused ? "Petals Off" : "Petals On"}</span>
          </button>

          <button
            type="button"
            className={`nav-icon-pill nav-music-pill ${isMusicPlaying ? "is-playing" : ""}`}
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? "Pause special song" : "Play special song"}
          >
            <Music size={15} aria-hidden="true" />
            <span className="nav-pill-label">{isMusicPlaying ? "Pause" : "Song"}</span>
            {isMusicPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="nav-mobile-drawer container glass-card-strong">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="nav-mobile-link"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="nav-mobile-date">
            {formatLoveText(loveStoryConfig.couple.milestoneTag)}
          </p>
        </div>
      )}
    </header>
  );
}
