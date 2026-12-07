import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, MailOpen, Sparkles } from "lucide-react";
import { loveStoryConfig, formatLoveText } from "../config/loveStoryConfig";
import "./OpenWhenSection.css";

export default function OpenWhenSection() {
  const { openWhenSection } = loveStoryConfig;
  const [openIds, setOpenIds] = useState(() => new Set());

  const toggleCard = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <section id="notes" className="section-block open-when-section" aria-labelledby="open-when-heading">
      <div className="container">
        <header className="section-header">
          {openWhenSection.eyebrow && (
            <p className="section-eyebrow">{formatLoveText(openWhenSection.eyebrow)}</p>
          )}
          <h2 id="open-when-heading" className="section-title">
            {openWhenSection.heading}
          </h2>
          <p className="section-subtitle">{formatLoveText(openWhenSection.subtitle)}</p>
        </header>

        <div className="open-when-grid">
          {openWhenSection.notes.map((note, idx) => {
            const isOpen = openIds.has(note.id);
            return (
              <motion.article
                key={note.id}
                className={`open-when-card glass-card-strong ${isOpen ? "is-open" : ""}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className="open-when-trigger"
                  onClick={() => toggleCard(note.id)}
                  aria-expanded={isOpen}
                >
                  <div className="open-when-top">
                    <span className="open-when-tag">
                      <Sparkles size={12} aria-hidden="true" />
                      <span>{note.tag}</span>
                    </span>
                    <span className="open-when-icon" aria-hidden="true">
                      {isOpen ? (
                        <MailOpen size={18} />
                      ) : (
                        <Heart size={18} fill="currentColor" />
                      )}
                    </span>
                  </div>

                  <h3 className="open-when-prompt">{formatLoveText(note.prompt)}</h3>

                  <span className="open-when-hint">
                    {isOpen ? "Tap to fold note" : "Tap to open note"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="open-when-body"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="open-when-message-box">
                        <p className="open-when-message">
                          {formatLoveText(note.message)}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
