"use client";

import { useState } from "react";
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

  const leftItems = CLIENT_TESTIMONIALS.slice(0, activeIndex);
  const activeItem = CLIENT_TESTIMONIALS[activeIndex];
  const rightItems = CLIENT_TESTIMONIALS.slice(activeIndex + 1);

  return (
    <section className="testimonials-section" id="client-results">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <div className="testimonials-eyebrow">/ CLIENT RESULTS</div>
          <h2 className="testimonials-title">
            What clients say.{" "}
            <span className="testimonials-title-accent">
              Coming with
              <br />
              our first pilots.
            </span>
          </h2>
        </div>

        <div className="testimonials-stage">
          {leftItems.length > 0 ? (
            <div className="testimonials-side-group">
              {leftItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`testimonial-photo-btn is-thumb ${item.tone}`}
                  onClick={() => setActiveIndex(idx)}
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
            <div className="testimonials-quote-block">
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
                      onClick={() => setActiveIndex(targetIndex)}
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

        <p className="testimonials-caption">
          PLACEHOLDERS. ADD REAL, APPROVED QUOTES, NAMES AND PHOTOS ONLY. TAP A
          PHOTO TO SHOW THAT CLIENT&apos;S QUOTE.
        </p>
      </div>
    </section>
  );
}
