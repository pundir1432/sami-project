"use client";

import { useState } from "react";
import { FiArrowUpRight, FiMousePointer } from "react-icons/fi";
import "./page.css";

export default function FreeSample() {
  const [isSwitched, setIsSwitched] = useState(false);

  return (
    <section className="free-sample-section" id="free-sample">
      <div className="free-sample-tick-left" aria-hidden="true" />
      <div className="free-sample-tick-right" aria-hidden="true" />

      <div className="free-sample-container">
        <div className="free-sample-eyebrow">
          MANAGED OUTBOUND, RUN BY AN AI SDR
        </div>

        <div className="free-sample-line1">
          <span className="free-sample-line1-text">Put your sales on</span>
          <span className="free-sample-arrow-badge" aria-hidden="true">
            <FiArrowUpRight size={22} strokeWidth={2.5} />
          </span>
        </div>

        <div className="free-sample-steroids">
          <span className="free-sample-big-word">ster</span>
          <button
            type="button"
            role="switch"
            aria-checked={isSwitched}
            aria-label="Switch to Sami"
            className={`free-sample-switch${isSwitched ? " is-on" : ""}`}
            onClick={() => setIsSwitched((prev) => !prev)}
          >
            <span className="free-sample-switch-thumb" />
          </button>
          <span className="free-sample-big-word">ids</span>
        </div>

        <div className="free-sample-line3">
          <span className="free-sample-click-icon" aria-hidden="true">
            <FiMousePointer size={15} />
          </span>
          <span className="free-sample-line3-text">Switch to Sami.</span>
        </div>

        <p className="free-sample-subtitle">
          Sami runs the outbound. You take the meetings.
          <br />
          Start with 10 free sample leads from your own market.
        </p>

        <button type="button" className="free-sample-cta">
          Get 10 sample leads
        </button>

        <a href="#packages" className="free-sample-link">
          See the packages
        </a>
      </div>
    </section>
  );
}
