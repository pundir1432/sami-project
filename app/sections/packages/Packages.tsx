"use client";

import { useRef, useState } from "react";
import {
  FiArrowRight,
  FiBarChart2,
  FiCheck,
  FiMessageSquare,
  FiMinus,
  FiPlus,
  FiSearch,
  FiSend,
} from "react-icons/fi";
import "./page.css";

interface PackagePlan {
  eyebrow: string;
  name: string;
  description: string;
  enginePrice: string;
  managedPrice: string;
  unitRate: string;
  popular?: boolean;
  features: string[];
}

const PLANS: PackagePlan[] = [
  {
    eyebrow: "500 WORKED LEADS / MONTH",
    name: "Starter",
    description: "To prove outbound works for you.",
    enginePrice: "$350",
    managedPrice: "$403",
    unitRate: "$0.70 a worked lead",
    features: [
      "500 worked leads a month",
      "1 LinkedIn account",
      "2 mailboxes, warmed up",
      "Sami Desk",
      "Reporting",
      "Day plan every morning",
    ],
  },
  {
    eyebrow: "1,000 WORKED LEADS / MONTH",
    name: "Growth",
    description: "Steady pipeline for a growing team.",
    enginePrice: "$650",
    managedPrice: "$748",
    unitRate: "$0.65 a worked lead",
    popular: true,
    features: [
      "1,000 worked leads a month",
      "2 LinkedIn accounts",
      "4 mailboxes, warmed up",
      "Sami Desk",
      "Reporting",
      "Day plan every morning",
    ],
  },
  {
    eyebrow: "2,000 WORKED LEADS / MONTH",
    name: "Scale",
    description: "Enough volume for several reps.",
    enginePrice: "$1,200",
    managedPrice: "$1,380",
    unitRate: "$0.60 a worked lead",
    features: [
      "2,000 worked leads a month",
      "4 LinkedIn accounts",
      "8 mailboxes, warmed up",
      "Sami Desk",
      "Reporting",
      "Day plan every morning",
    ],
  },
  {
    eyebrow: "8,000 WORKED LEADS / MONTH",
    name: "Territory",
    description: "Full coverage of a large market.",
    enginePrice: "$4,000",
    managedPrice: "$4,600",
    unitRate: "$0.50 a worked lead",
    features: [
      "8,000 worked leads a month",
      "10 LinkedIn accounts",
      "30 mailboxes, warmed up",
      "Sami Desk",
      "Reporting",
      "Day plan every morning",
    ],
  },
];

const EVERY_PACKAGE = [
  {
    label: "FIND",
    mobileTitle: "Find",
    tone: "is-blue",
    icon: FiSearch,
    items: [
      "Your ideal customer and market size",
      "Companies and decision-makers",
      "Contacts enriched and verified",
    ],
  },
  {
    label: "REACH",
    mobileTitle: "Reach",
    tone: "is-pink",
    icon: FiSend,
    items: [
      "Cold email sequences",
      "LinkedIn requests, notes and messages",
      "Mailboxes set up and warmed up",
    ],
  },
  {
    label: "REPLY",
    mobileTitle: "Reply",
    tone: "is-green",
    icon: FiMessageSquare,
    items: [
      "Every reply read and sorted",
      "Replies drafted for your approval",
      "Engaged prospects handed to your team",
    ],
  },
  {
    label: "REPORT",
    mobileTitle: "Report",
    tone: "is-amber",
    icon: FiBarChart2,
    items: ["Sami Desk", "Day plan every morning", "Weekly report"],
  },
];

export default function Packages() {
  const [mode, setMode] = useState<"engine" | "managed">("engine");
  const [selectedPlan, setSelectedPlan] = useState<string>("Growth");
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    Growth: true,
  });
  const [mobileSlide, setMobileSlide] = useState(0);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const toggleCardFeatures = (planName: string) => {
    setExpandedCards((prev) => ({ ...prev, [planName]: !prev[planName] }));
  };

  const handleGridScroll = () => {
    const el = gridRef.current;
    if (!el || el.children.length === 0) return;
    const firstCard = el.children[0] as HTMLElement;
    const step = firstCard.offsetWidth + 14;
    if (step > 0) {
      const idx = Math.round(el.scrollLeft / step);
      setMobileSlide(Math.max(0, Math.min(PLANS.length - 1, idx)));
    }
  };

  const scrollToSlide = (idx: number) => {
    const el = gridRef.current;
    if (!el || el.children.length === 0) return;
    const target = el.children[idx] as HTMLElement | undefined;
    if (target) {
      el.scrollTo({ left: target.offsetLeft - 16, behavior: "smooth" });
      setMobileSlide(idx);
    }
  };

  return (
    <section className="packages-section" id="packages">
      <div className="packages-container">
        <div className="packages-header">
          <div className="packages-eyebrow">/ PACKAGES</div>
          <h2 className="packages-title">
            Pay for leads Sami has worked,{" "}
            <span className="packages-title-accent">
              not
              <br />
              for seats.
            </span>
          </h2>
          <p className="packages-subtitle">
            A worked lead is a verified decision-maker in your market that Sami
            has researched, contacted and followed up. We never sell bare lists.
          </p>
        </div>

        <div className="packages-toggle-row">
          <div className="packages-toggle-pill" role="tablist" aria-label="Service mode">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "engine"}
              className={`packages-toggle-btn${mode === "engine" ? " is-active" : ""}`}
              onClick={() => setMode("engine")}
            >
              <span className="packages-toggle-desktop">Engine: your rep replies</span>
              <span className="packages-toggle-mobile">Engine</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "managed"}
              className={`packages-toggle-btn${mode === "managed" ? " is-active" : ""}`}
              onClick={() => setMode("managed")}
            >
              <span className="packages-toggle-desktop">Managed: we reply and book</span>
              <span className="packages-toggle-mobile">Managed</span>
            </button>
          </div>
          <span className="packages-region-note">One price in every region.</span>
          <p className="packages-mobile-mode-note">
            Engine: your rep replies. Managed: we reply and book.
            <br />
            One price in every region.
          </p>
        </div>

        <div className="packages-grid-stage">
          <div className="packages-glow-left" aria-hidden="true" />
          <div className="packages-glow-right" aria-hidden="true" />

          <div
            ref={gridRef}
            className="packages-grid"
            onScroll={handleGridScroll}
          >
            {PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.name;
              const isExpanded = Boolean(expandedCards[plan.name]);
              const activePrice =
                mode === "engine" ? plan.enginePrice : plan.managedPrice;
              const altPriceLabel =
                mode === "engine"
                  ? `Managed ${plan.managedPrice}/mo`
                  : `Engine ${plan.enginePrice}/mo`;

              const cardContent = (
                <>
                  <div className="package-eyebrow">
                    <span className="package-eyebrow-dot" aria-hidden="true" />
                    <span>{plan.eyebrow}</span>
                  </div>
                  <h3 className="package-name">{plan.name}</h3>
                  <p className="package-desc">{plan.description}</p>

                  <div className="package-price-row">
                    <button
                      type="button"
                      className={`package-cta${isSelected ? " is-primary" : ""}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPlan(plan.name);
                      }}
                    >
                      Get started
                    </button>
                    <div className="package-price">
                      <span className="package-price-amount">{activePrice}</span>
                      <span className="package-price-period">/mo</span>
                    </div>
                  </div>

                  <div className="package-unit-note">
                    {plan.unitRate} · {altPriceLabel}
                  </div>

                  <button
                    type="button"
                    className="package-included-toggle"
                    aria-expanded={isExpanded}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCardFeatures(plan.name);
                    }}
                  >
                    <span>What&apos;s included</span>
                    <span className="package-included-icon" aria-hidden="true">
                      {isExpanded ? <FiMinus size={13} /> : <FiPlus size={13} />}
                    </span>
                  </button>

                  <ul
                    className={`package-features${
                      isExpanded ? " is-mobile-open" : ""
                    }`}
                  >
                    {plan.features.map((feat) => (
                      <li key={feat}>
                        <FiCheck className="package-check" size={13} aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </>
              );

              if (isSelected) {
                return (
                  <div
                    key={plan.name}
                    className="package-card-popular-wrap"
                    onClick={() => setSelectedPlan(plan.name)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={true}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedPlan(plan.name);
                      }
                    }}
                  >
                    <div className="package-card-popular-inner">
                      <div className="package-popular-banner">
                        {plan.popular ? "MOST POPULAR" : "SELECTED"}
                      </div>
                      <div className="package-card-popular-body">{cardContent}</div>
                    </div>
                  </div>
                );
              }

              return (
                <article
                  key={plan.name}
                  className="package-card"
                  onClick={() => setSelectedPlan(plan.name)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={false}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedPlan(plan.name);
                    }
                  }}
                >
                  {cardContent}
                </article>
              );
            })}
          </div>

          <div className="packages-mobile-swipe-bar">
            <div className="packages-mobile-dots" role="tablist" aria-label="Package slides">
              {PLANS.map((plan, idx) => (
                <button
                  key={plan.name}
                  type="button"
                  role="tab"
                  aria-selected={mobileSlide === idx}
                  aria-label={plan.name}
                  className={`packages-mobile-dot${
                    mobileSlide === idx ? " is-active" : ""
                  }`}
                  onClick={() => scrollToSlide(idx)}
                />
              ))}
            </div>
            <span className="packages-mobile-swipe-text">SWIPE LEFT OR RIGHT</span>
          </div>
        </div>

        <div className="every-package-box">
          <h3 className="every-package-title">In every package</h3>
          <div className="every-package-grid">
            {EVERY_PACKAGE.map((col) => {
              const Icon = col.icon;
              return (
                <div key={col.label} className="every-package-col-card">
                  <div className="every-package-col-label">{col.label}</div>
                  <div className="every-package-mobile-head">
                    <span className={`every-package-icon ${col.tone}`} aria-hidden="true">
                      <Icon size={14} />
                    </span>
                    <span className="every-package-mobile-title">{col.mobileTitle}</span>
                  </div>
                  <ul className="every-package-list">
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pilot-banner">
          <div>
            <div className="pilot-eyebrow">/ START HERE</div>
            <h3 className="pilot-title">60-day Pilot</h3>
            <p className="pilot-desc">
              1,000 worked leads over 60 days, on Engine: your rep handles the
              replies. A full run of the system before you choose a package.
            </p>
          </div>
          <div className="pilot-right">
            <div className="pilot-price-group">
              <div className="pilot-price">$1,300</div>
              <div className="pilot-price-sub">one time</div>
            </div>
            <button type="button" className="pilot-cta">
              <span>Get 10 sample leads</span>
              <span className="pilot-cta-arrow" aria-hidden="true">
                <FiArrowRight size={12} />
              </span>
            </button>
          </div>
        </div>

        <p className="packages-footnote">
          One price in every region. Prices are per month, before tax.
        </p>
      </div>
    </section>
  );
}
