"use client";

import { useRef, useState } from "react";
import "./page.css";

interface ClientTestimonial {
  id: number;
  tone: string;
  quote: string;
  name: string;
  role: string;
}

const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 1,
    tone: "tone-1",
    quote:
      "Real client quote goes here. Two or three sentences, in the client's own approved words, about what changed after Sami.",
    name: "Client name",
    role: "Title, Company",
  },
  {
    id: 2,
    tone: "tone-2",
    quote:
      "Real client quote goes here. Two or three sentences, in the client's own approved words, about what changed after Sami.",
    name: "Client name",
    role: "Title, Company",
  },
  {
    id: 3,
    tone: "tone-3",
    quote:
      "Real client quote goes here. Two or three sentences, in the client's own approved words, about what changed after Sami.",
    name: "Client name",
    role: "Title, Company",
  },
  {
    id: 4,
    tone: "tone-4",
    quote:
      "Real client quote goes here. Two or three sentences, in the client's own approved words, about what changed after Sami.",
    name: "Client name",
    role: "Title, Company",
  },
  {
    id: 5,
    tone: "tone-5",
    quote:
      "Real client quote goes here. Two or three sentences, in the client's own approved words, about what changed after Sami.",
    name: "Client name",
    role: "Title, Company",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const touchStartX = useRef<number | null>(null);

  const handleSelect = (nextIdx: number, explicitDir?: "next" | "prev") => {
    if (nextIdx === activeIndex) return;
    setSlideDir(explicitDir ?? (nextIdx > activeIndex ? "next" : "prev"));
    setActiveIndex(nextIdx);
  };

  const leftItems = CLIENT_TESTIMONIALS.slice(0, activeIndex);
  const activeItem = CLIENT_TESTIMONIALS[activeIndex];
  const rightItems = CLIENT_TESTIMONIALS.slice(activeIndex + 1);
  const total = CLIENT_TESTIMONIALS.length;

  const getCircularDiff = (idx: number) => {
    let diff = idx - activeIndex;
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
  };

  return (
    <section className="testimonials-section" id="client-results">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <div className="testimonials-eyebrow">/ CLIENT RESULTS</div>
          <h2 className="testimonials-title">
            What clients say.{" "}
            <span className="testimonials-title-accent">
              Coming
              <br />
              with our first pilots.
            </span>
          </h2>
        </div>

        {/* Desktop Stage */}
        <div className="testimonials-stage">
          {leftItems.length > 0 ? (
            <div className="testimonials-side-group">
              {leftItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`testimonial-photo-btn is-thumb ${item.tone}`}
                  onClick={() => handleSelect(idx)}
                  aria-label={`Show quote from client ${item.id}`}
                >
                  <span className="testimonial-silhouette" aria-hidden="true">
                    <span className="testimonial-head" />
                    <span className="testimonial-shoulders" />
                  </span>
                </button>
              ))}
            </div>
          ) : null}

          <div
            className={`testimonial-photo-btn is-active ${activeItem.tone}`}
            role="region"
            aria-label={`Selected client ${activeItem.id}`}
          >
            <span className="testimonial-silhouette" aria-hidden="true">
              <span className="testimonial-head" />
              <span className="testimonial-shoulders" />
            </span>
          </div>

          <div className="testimonials-right-col">
            <div
              key={`desktop-quote-${activeItem.id}`}
              className={`testimonials-quote-block is-slide-${slideDir}`}
            >
              <div className="testimonials-quote-eyebrow">CLIENT RESULT</div>
              <p className="testimonials-quote-text">{activeItem.quote}</p>
              <div className="testimonials-quote-divider" aria-hidden="true" />
              <div className="testimonials-client-name">{activeItem.name}</div>
              <div className="testimonials-client-role">{activeItem.role}</div>
            </div>

            {rightItems.length > 0 ? (
              <div className="testimonials-side-group">
                {rightItems.map((item, idx) => {
                  const targetIndex = activeIndex + 1 + idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`testimonial-photo-btn is-thumb ${item.tone}`}
                      onClick={() => handleSelect(targetIndex)}
                      aria-label={`Show quote from client ${item.id}`}
                    >
                      <span className="testimonial-silhouette" aria-hidden="true">
                        <span className="testimonial-head" />
                        <span className="testimonial-shoulders" />
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        </div>

        {/* Mobile Carousel Stage */}
        <div className="testimonials-mobile-stage">
          <div
            className="testimonials-mobile-viewport"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) < 35) return;
              if (delta < 0) {
                handleSelect((activeIndex + 1) % total, "next");
              } else {
                handleSelect((activeIndex - 1 + total) % total, "prev");
              }
            }}
          >
            {CLIENT_TESTIMONIALS.map((item, idx) => {
              const diff = getCircularDiff(idx);
              const isActive = diff === 0;
              const slotClass =
                diff === 0
                  ? "is-active slot-center"
                  : diff === -1
                    ? "is-thumb slot-left"
                    : diff === 1
                      ? "is-thumb slot-right"
                      : diff < -1
                        ? "is-thumb slot-far-left"
                        : "is-thumb slot-far-right";

              return (
                <button
                  key={item.id}
                  type="button"
                  className={`testimonial-photo-btn is-mobile-card ${slotClass} ${item.tone}`}
                  onClick={() => handleSelect(idx, diff < 0 ? "prev" : "next")}
                  aria-label={`Show quote from client ${item.id}`}
                  aria-pressed={isActive}
                  tabIndex={Math.abs(diff) <= 1 ? 0 : -1}
                >
                  <span className="testimonial-silhouette" aria-hidden="true">
                    <span className="testimonial-head" />
                    <span className="testimonial-shoulders" />
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={`mobile-quote-${activeItem.id}`}
            className={`testimonials-quote-block is-mobile is-slide-${slideDir}`}
          >
            <div className="testimonials-quote-eyebrow">CLIENT RESULT</div>
            <p className="testimonials-quote-text">{activeItem.quote}</p>
            <div className="testimonials-quote-divider" aria-hidden="true" />
            <div className="testimonials-client-name">{activeItem.name}</div>
            <div className="testimonials-client-role">{activeItem.role}</div>
          </div>

          <div className="testimonials-dots" role="tablist" aria-label="Client slides">
            {CLIENT_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Client ${item.id}`}
                className={`testimonials-dot${idx === activeIndex ? " is-active" : ""}`}
                onClick={() => handleSelect(idx)}
              />
            ))}
          </div>
        </div>

        <p className="testimonials-caption">
          PLACEHOLDERS. ADD REAL, APPROVED QUOTES, NAMES AND PHOTOS ONLY. TAP A
          PHOTO TO SHOW THAT CLIENT&apos;S QUOTE.
        </p>
      </div>
    </section>
  );
}
