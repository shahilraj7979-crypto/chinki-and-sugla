import React from "react";
import { motion } from "framer-motion";
import { Calendar, Heart, MapPin } from "lucide-react";
import { loveStoryConfig, formatLoveText } from "../config/loveStoryConfig";
import "./OurStory.css";

export default function OurStory() {
  const { storySection } = loveStoryConfig;

  return (
    <section id="story" className="section-block story-section" aria-labelledby="story-heading">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">{storySection.eyebrow}</p>
          <h2 id="story-heading" className="section-title">
            {storySection.heading}
          </h2>
          <p className="section-subtitle">{formatLoveText(storySection.subtitle)}</p>
        </header>

        <div className="timeline-wrapper">
          <div className="timeline-spine" aria-hidden="true" />

          {storySection.milestones.map((item, index) => {
            const isEven = index % 2 === 1;
            return (
              <motion.article
                key={item.id}
                className={`timeline-item ${isEven ? "is-right" : "is-left"}`}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="timeline-node" aria-hidden="true">
                  <Heart size={14} fill="currentColor" />
                </div>

                <div className="timeline-card glass-card">
                  <div className="timeline-media-frame">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      width="480"
                      height="320"
                      loading="lazy"
                      className="timeline-image"
                    />
                    <span className="timeline-chapter-pill">{item.tag}</span>
                  </div>

                  <div className="timeline-body">
                    <div className="timeline-meta">
                      <span className="timeline-meta-chip">
                        <Calendar size={13} aria-hidden="true" />
                        {formatLoveText(item.date)}
                      </span>
                      {item.location && (
                        <span className="timeline-meta-chip">
                          <MapPin size={13} aria-hidden="true" />
                          {formatLoveText(item.location)}
                        </span>
                      )}
                    </div>

                    <h3 className="timeline-title">{formatLoveText(item.title)}</h3>
                    <p className="timeline-desc">{formatLoveText(item.description)}</p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
