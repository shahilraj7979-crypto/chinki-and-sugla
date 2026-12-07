import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Mail, RotateCcw } from "lucide-react";
import { loveStoryConfig, formatLoveText } from "../config/loveStoryConfig";
import "./LoveLetter.css";

export default function LoveLetter() {
  const { loveLetter } = loveStoryConfig;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="section-block letter-section" aria-labelledby="letter-heading">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">{loveLetter.eyebrow}</p>
          <h2 id="letter-heading" className="section-title">
            {loveLetter.heading}
          </h2>
          <p className="section-subtitle">{formatLoveText(loveLetter.envelopePrompt)}</p>
        </header>

        <div className="envelope-stage">
          {/* Subtle floating hearts when open */}
          <AnimatePresence>
            {isOpen && (
              <div className="letter-floating-hearts" aria-hidden="true">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <motion.span
                    key={idx}
                    className="letter-heart-mote"
                    style={{ left: `${10 + idx * 11}%` }}
                    initial={{ opacity: 0, y: 30, scale: 0.6 }}
                    animate={{
                      opacity: [0, 0.75, 0],
                      y: [-10, -140 - (idx % 3) * 35],
                      x: [0, idx % 2 === 0 ? 18 : -18],
                      scale: [0.7, 1.05, 0.85],
                    }}
                    transition={{
                      duration: 4.5 + (idx % 3),
                      delay: idx * 0.45,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  >
                    <Heart size={14 + (idx % 3) * 4} fill="currentColor" />
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Realistic 3D Envelope */}
          <div className={`envelope-3d ${isOpen ? "is-open" : ""}`}>
            <div className="envelope-back" />

            {/* Letter sheet emerging from inside the envelope */}
            <motion.div
              className="envelope-peek-card"
              animate={{
                y: isOpen ? -68 : 0,
                opacity: isOpen ? 1 : 0.9,
              }}
              transition={{ duration: 0.75, delay: isOpen ? 0.25 : 0, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <span className="peek-script">{formatLoveText(loveLetter.greeting)}</span>
            </motion.div>

            {/* Envelope Front Pocket */}
            <div className="envelope-pocket-left" aria-hidden="true" />
            <div className="envelope-pocket-right" aria-hidden="true" />
            <div className="envelope-pocket-bottom" aria-hidden="true" />

            {/* 3D Top Flap */}
            <div className="envelope-flap" aria-hidden="true">
              <div className="envelope-flap-inner" />
            </div>

            {/* Wax Seal */}
            <button
              type="button"
              className="wax-seal-btn"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close love letter envelope" : "Open love letter envelope"}
            >
              <Heart size={20} fill="currentColor" aria-hidden="true" />
            </button>
          </div>

          <div className="envelope-cta-wrap">
            {!isOpen ? (
              <button
                type="button"
                className="btn-luxury"
                onClick={() => setIsOpen(true)}
              >
                <Mail size={18} aria-hidden="true" />
                <span>{formatLoveText(loveLetter.buttonText)}</span>
              </button>
            ) : (
              <button
                type="button"
                className="btn-champagne"
                onClick={() => setIsOpen(false)}
              >
                <RotateCcw size={16} aria-hidden="true" />
                <span>{loveLetter.closeButtonText}</span>
              </button>
            )}
          </div>

          {/* Full Handwritten Stationery Letter Reveal */}
          <AnimatePresence>
            {isOpen && (
              <motion.article
                className="stationery-letter"
                aria-label="Personalised love letter"
                initial={{ opacity: 0, y: 36, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.96 }}
                transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="stationery-inner-border">
                  <div className="stationery-crest" aria-hidden="true">
                    <Heart size={18} fill="currentColor" />
                  </div>

                  <p className="letter-greeting">{formatLoveText(loveLetter.greeting)}</p>

                  <div className="letter-paragraphs">
                    {loveLetter.paragraphs.map((para, idx) => (
                      <p key={idx}>{formatLoveText(para)}</p>
                    ))}
                  </div>

                  <div className="letter-signoff">
                    <p className="letter-closing">{formatLoveText(loveLetter.closing)}</p>
                    <p className="letter-signature">{formatLoveText(loveLetter.signature)}</p>
                  </div>

                  {loveLetter.postscript && (
                    <p className="letter-postscript">{formatLoveText(loveLetter.postscript)}</p>
                  )}
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
