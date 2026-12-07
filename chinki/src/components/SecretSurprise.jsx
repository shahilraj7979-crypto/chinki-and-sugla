import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { loveStoryConfig, formatLoveText } from "../config/loveStoryConfig";
import "./SecretSurprise.css";

export default function SecretSurprise() {
  const { secretSurprise } = loveStoryConfig;
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="secret" className="section-block secret-section" aria-labelledby="secret-heading">
      <div className="container">
        <div className="secret-sanctuary">
          <div className="secret-glow-ambient" aria-hidden="true" />

          <p className="secret-eyebrow">
            <Sparkles size={13} aria-hidden="true" />
            <span>{secretSurprise.eyebrow}</span>
            <Sparkles size={13} aria-hidden="true" />
          </p>

          <h2 id="secret-heading" className="sr-only">
            Secret Surprise
          </h2>

          {!revealed ? (
            <div className="secret-locked-state">
              <p className="secret-hint">{secretSurprise.hintText}</p>

              <motion.button
                type="button"
                className="secret-heart-trigger"
                onClick={() => setRevealed(true)}
                aria-label={secretSurprise.buttonAriaLabel}
                whileHover={{ scale: 1.14 }}
                whileTap={{ scale: 0.92 }}
              >
                <span className="secret-heart-aura" aria-hidden="true" />
                <Heart size={28} fill="currentColor" className="pulse-heart-glow" aria-hidden="true" />
              </motion.button>

              <span className="secret-tap-caption">Tap the glowing heart</span>
            </div>
          ) : (
            <AnimatePresence>
              <motion.div
                className="secret-revealed-state"
                initial={{ opacity: 0, scale: 0.92, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="secret-burst-hearts" aria-hidden="true">
                  {Array.from({ length: 10 }).map((_, idx) => (
                    <motion.span
                      key={idx}
                      className="secret-burst-dot"
                      initial={{ opacity: 0.9, scale: 0.5, x: 0, y: 0 }}
                      animate={{
                        opacity: 0,
                        scale: 1.25,
                        x: Math.cos((idx / 10) * Math.PI * 2) * 95,
                        y: Math.sin((idx / 10) * Math.PI * 2) * 65,
                      }}
                      transition={{ duration: 1.3, ease: "easeOut" }}
                    >
                      <Heart size={12} fill="currentColor" />
                    </motion.span>
                  ))}
                </div>

                <motion.p
                  className="secret-reveal-lead"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.6 }}
                >
                  {formatLoveText(secretSurprise.revealLead)}
                </motion.p>

                <motion.p
                  className="secret-reveal-message"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  {formatLoveText(secretSurprise.revealMessage)}
                </motion.p>

                <motion.p
                  className="secret-reveal-signature"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.6 }}
                >
                  {formatLoveText(secretSurprise.revealSignature)}
                </motion.p>

                <button
                  type="button"
                  className="secret-hide-btn"
                  onClick={() => setRevealed(false)}
                >
                  Hide secret again
                </button>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
