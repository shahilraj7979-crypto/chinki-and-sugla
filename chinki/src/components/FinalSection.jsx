import React from "react";
import { motion } from "framer-motion";
import { ArrowUp, Heart } from "lucide-react";
import { loveStoryConfig, formatLoveText } from "../config/loveStoryConfig";
import "./FinalSection.css";

export default function FinalSection() {
  const { finale } = loveStoryConfig;

  return (
    <footer id="finale" className="finale-section">
      <div className="finale-glow finale-glow-center" aria-hidden="true" />

      {/* Local floating rose petals inside the finale */}
      <div className="finale-petals" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, idx) => (
          <span
            key={idx}
            className="finale-petal-dot"
            style={{
              left: `${8 + idx * 12}%`,
              animationDelay: `${idx * 0.9}s`,
              animationDuration: `${10 + (idx % 4) * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="container">
        <motion.div
          className="finale-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="finale-heart-wrap" aria-hidden="true">
            <Heart size={46} fill="currentColor" className="pulse-heart-glow" />
          </div>

          <h2 className="finale-heading">
            {finale.lineOne}
            <br />
            <span>{finale.lineTwo}</span>
          </h2>

          <p className="finale-signature">{formatLoveText(finale.signature)}</p>
          <p className="finale-dedication">{formatLoveText(finale.dedication)}</p>

          <a href="#hero" className="finale-top-btn">
            <ArrowUp size={16} aria-hidden="true" />
            <span>Back to the Beginning</span>
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
