import React, { useMemo } from "react";

/**
 * AmbientEffects renders delicate falling rose petals and gently rising
 * translucent hearts across the viewport.
 * Respects reduced motion and supports pausing via the `paused` prop.
 */
export default function AmbientEffects({ paused = false }) {
  const petals = useMemo(
    () => [
      { id: "p1", left: "5%", size: 16, duration: "15s", delay: "0s", sway: "45px", opacity: 0.52, color: "#e89bae" },
      { id: "p2", left: "14%", size: 13, duration: "19s", delay: "3s", sway: "-36px", opacity: 0.45, color: "#f3c1cf" },
      { id: "p3", left: "26%", size: 18, duration: "17s", delay: "6s", sway: "52px", opacity: 0.48, color: "#d96b84" },
      { id: "p4", left: "38%", size: 14, duration: "21s", delay: "1.5s", sway: "-42px", opacity: 0.4, color: "#f0b9c8" },
      { id: "p5", left: "52%", size: 17, duration: "16s", delay: "4.5s", sway: "34px", opacity: 0.5, color: "#e68fa5" },
      { id: "p6", left: "64%", size: 12, duration: "20s", delay: "8s", sway: "-48px", opacity: 0.38, color: "#f5ccd8" },
      { id: "p7", left: "76%", size: 16, duration: "14.5s", delay: "2.2s", sway: "38px", opacity: 0.46, color: "#d96b84" },
      { id: "p8", left: "88%", size: 15, duration: "18s", delay: "5.5s", sway: "-34px", opacity: 0.44, color: "#e89bae" },
      { id: "p9", left: "94%", size: 13, duration: "22s", delay: "9s", sway: "28px", opacity: 0.36, color: "#e9c98c" },
    ],
    []
  );

  const hearts = useMemo(
    () => [
      { id: "h1", left: "10%", size: 15, duration: "16s", delay: "1s", sway: "-24px", opacity: 0.34 },
      { id: "h2", left: "29%", size: 12, duration: "19s", delay: "4s", sway: "28px", opacity: 0.28 },
      { id: "h3", left: "47%", size: 17, duration: "14s", delay: "7s", sway: "-20px", opacity: 0.32 },
      { id: "h4", left: "69%", size: 14, duration: "18s", delay: "2.5s", sway: "26px", opacity: 0.3 },
      { id: "h5", left: "84%", size: 16, duration: "15s", delay: "5.8s", sway: "-30px", opacity: 0.34 },
    ],
    []
  );

  return (
    <div className="ambient-layer" data-paused={paused ? "true" : "false"} aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.id}
          className="ambient-particle ambient-petal"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.25}px`,
            "--fall-duration": p.duration,
            "--fall-delay": p.delay,
            "--sway-x": p.sway,
            "--max-opacity": p.opacity,
          }}
        >
          <svg viewBox="0 0 24 30" width="100%" height="100%" aria-hidden="true">
            <path
              d="M12 1C18 5 23 12 21 20C19.5 26 14 29 12 29C10 29 4.5 26 3 20C1 12 6 5 12 1Z"
              fill={p.color}
            />
          </svg>
        </span>
      ))}

      {hearts.map((h) => (
        <span
          key={h.id}
          className="ambient-particle ambient-heart"
          style={{
            left: h.left,
            width: `${h.size}px`,
            height: `${h.size}px`,
            "--float-duration": h.duration,
            "--float-delay": h.delay,
            "--sway-x": h.sway,
            "--max-opacity": h.opacity,
          }}
        >
          <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true">
            <path
              d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"
              fill="rgba(201, 91, 120, 0.55)"
            />
          </svg>
        </span>
      ))}
    </div>
  );
}
