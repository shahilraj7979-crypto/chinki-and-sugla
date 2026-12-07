import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { loveStoryConfig, formatLoveText } from "../config/loveStoryConfig";
import "./OurMemories.css";

export default function OurMemories() {
  const { memoriesSection } = loveStoryConfig;
  const photos = memoriesSection.photos;
  const [activeIndex, setActiveIndex] = useState(null);

  const dialogRef = useRef(null);

  // Safari fallback for closedby="any" on native <dialog>
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCloseEvent = () => {
      dialog.returnValue = "";
      setActiveIndex(null);
    };

    dialog.addEventListener("close", handleCloseEvent);

    let cleanupBackdrop = () => {};
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupBackdrop = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleCloseEvent);
      cleanupBackdrop();
    };
  }, []);

  // Keyboard navigation while lightbox is open
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, photos.length]);

  const openLightbox = (index) => {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setActiveIndex(null);
  };

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section id="memories" className="section-block memories-section" aria-labelledby="memories-heading">
      <div className="container">
        <header className="section-header">
          <p className="section-eyebrow">{memoriesSection.eyebrow}</p>
          <h2 id="memories-heading" className="section-title">
            {memoriesSection.heading}
          </h2>
          {memoriesSection.subtitle && (
            <p className="section-subtitle">{formatLoveText(memoriesSection.subtitle)}</p>
          )}
        </header>

        {/* Clean 3-Photo Gallery Grid */}
        <div className="memories-grid">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              className="memory-card glass-card-strong"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                className="memory-frame-btn"
                onClick={() => openLightbox(index)}
                aria-label={`Expand memory photo ${index + 1}`}
              >
                <div className="memory-photo-wrap">
                  <img
                    src={photo.src}
                    alt={formatLoveText(photo.alt)}
                    width="600"
                    height="800"
                    loading="lazy"
                    className="memory-photo"
                  />
                  <span className="memory-zoom-badge" aria-hidden="true">
                    <ZoomIn size={16} />
                  </span>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Native Accessible <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        className="memory-lightbox"
        closedby="any"
        aria-labelledby="lightbox-photo-title"
      >
        {activePhoto && (
          <div className="lightbox-shell glass-card-strong">
            <h1 id="lightbox-photo-title" className="sr-only">
              Expanded memory photo {activeIndex + 1} of {photos.length}
            </h1>

            <button
              type="button"
              className="lightbox-close-btn"
              onClick={closeLightbox}
              aria-label="Close expanded photo"
              autoFocus
            >
              <X size={20} aria-hidden="true" />
            </button>

            <div className="lightbox-stage">
              <button
                type="button"
                className="lightbox-nav-btn lightbox-prev"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length)
                }
                aria-label="Previous memory"
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>

              <img
                src={activePhoto.src}
                alt={formatLoveText(activePhoto.alt)}
                className="lightbox-image"
              />

              <button
                type="button"
                className="lightbox-nav-btn lightbox-next"
                onClick={() => setActiveIndex((prev) => (prev + 1) % photos.length)}
                aria-label="Next memory"
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>

            <div className="lightbox-footer">
              <span className="lightbox-counter">
                {activeIndex + 1} / {photos.length}
              </span>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
