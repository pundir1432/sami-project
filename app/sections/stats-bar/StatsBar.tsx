import type { ReactNode } from "react";
import { LuGift, LuSend, LuZap } from "react-icons/lu";
import "./page.css";

interface StatCard {
  id: string;
  label: string;
  icon: ReactNode;
  valueMain: string;
  valueAccent?: string;
  valueAccentTone?: "pink" | "periwinkle";
  valueSuffix?: string;
  description: string;
}

const STATS_CARDS: StatCard[] = [
  {
    id: "reach",
    label: "REACH",
    icon: <LuSend size={16} />,
    valueMain: "100K",
    valueAccent: "+",
    valueAccentTone: "pink",
    description: "touchpoints a month across email and LinkedIn",
  },
  {
    id: "automation",
    label: "AUTOMATION",
    icon: <LuZap size={16} />,
    valueMain: "8",
    valueAccent: " of ",
    valueAccentTone: "periwinkle",
    valueSuffix: "10",
    description: "sales jobs automated by Sami",
  },
  {
    id: "free-sample",
    label: "FREE SAMPLE",
    icon: <LuGift size={16} />,
    valueMain: "10",
    valueAccent: " leads",
    valueAccentTone: "periwinkle",
    description: "free sample from your own market, in 48 hours",
  },
];

export default function StatsBar() {
  return (
    <section
      className="stats-bar-section position-relative overflow-hidden py-4 py-lg-5 px-3 px-lg-4"
      aria-label="Key metrics"
    >
      {/* Left-top & right-bottom ambient glows */}
      <div
        className="stats-glow-left position-absolute rounded-circle"
        aria-hidden="true"
      />
      <div
        className="stats-glow-right position-absolute rounded-circle"
        aria-hidden="true"
      />

      <div className="stats-bar-container mx-auto position-relative z-1">
        <div className="row g-3 g-lg-4">
          {STATS_CARDS.map((card) => (
            <div key={card.id} className="col-12 col-lg-4">
              <div className="stats-bar-card h-100 rounded-4 p-4 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-3">
                    <span
                      className="stats-bar-icon rounded-3 d-inline-flex align-items-center justify-content-center"
                      aria-hidden="true"
                    >
                      {card.icon}
                    </span>
                    <span className="stats-bar-label fw-medium text-uppercase">
                      {card.label}
                    </span>
                  </div>

                  <h2 className="stats-bar-value fw-medium text-white mb-2">
                    <span>{card.valueMain}</span>
                    {card.valueAccent && (
                      <span
                        className={
                          card.valueAccentTone === "pink"
                            ? "stats-accent-pink"
                            : "stats-accent-periwinkle"
                        }
                      >
                        {card.valueAccent}
                      </span>
                    )}
                    {card.valueSuffix && <span>{card.valueSuffix}</span>}
                  </h2>
                </div>

                <p className="stats-bar-desc mb-0">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
