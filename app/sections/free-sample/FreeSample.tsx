"use client";

import { useState, type FormEvent } from "react";
import {
  LuArrowRight,
  LuCircleCheckBig,
  LuClock,
  LuCreditCard,
  LuLock,
  LuMail,
} from "react-icons/lu";
import "./page.css";

interface SampleDeliverable {
  number: string;
  title: string;
  description: string;
}

const DELIVERABLES: SampleDeliverable[] = [
  {
    number: "01",
    title: "Your market size",
    description: "How many companies fit who you sell to.",
  },
  {
    number: "02",
    title: "Ten companies, and who to speak to",
    description: "The decision-maker at each one.",
  },
  {
    number: "03",
    title: "Three first messages",
    description: "Written for your prospects, and checked.",
  },
];

const STEPS = [
  { id: 1, label: "Email" },
  { id: 2, label: "Who you sell to" },
  { id: 3, label: "Your market" },
];

export default function FreeSample() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [marketInfo, setMarketInfo] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => prev + 1);
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setStep(1);
    setEmail("");
    setTargetRole("");
    setMarketInfo("");
  };

  return (
    <section
      id="free-sample"
      className="free-sample-section position-relative overflow-hidden py-5 px-3 px-lg-4"
      aria-label="Request free sample leads"
    >
      <div className="free-sample-container mx-auto position-relative z-1">
        {/* Centered Header */}
        <div className="text-center mx-auto sample-header-wrap mb-5 position-relative z-1">
          <div className="sample-eyebrow fw-medium text-uppercase mb-3">
            / FREE SAMPLE
          </div>
          <h2 className="sample-title fw-medium text-white mb-3">
            See what Sami would build{" "}
            <span className="sample-title-accent">for your market.</span>
          </h2>
          <p className="sample-subtitle fw-normal mx-auto mb-0">
            Tell us who you sell to. In 48 hours you get 10 sample leads from
            your own market, free.
          </p>
        </div>

        {/* Split Form + Summary Card Wrapper with Card-Anchored Glows */}
        <div className="sample-card-wrap position-relative mx-auto">
          <div
            className="sample-glow-left position-absolute rounded-circle"
            aria-hidden="true"
          />
          <div
            className="sample-glow-right position-absolute rounded-circle"
            aria-hidden="true"
          />

          {/* Split Form + Summary Card */}
          <div className="sample-card position-relative z-1 mx-auto rounded-4 overflow-hidden">
            <div className="row g-0">
              {/* Left White Form Column */}
              <div className="col-12 col-lg-6 bg-white p-4 p-lg-5 d-flex flex-column justify-content-between">
                {submitted ? (
                  <div className="py-4">
                    <span className="sample-success-icon rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                      <LuCircleCheckBig size={26} />
                    </span>
                    <h3 className="sample-form-heading fw-semibold mb-2">
                      Your 10 sample leads are queued
                    </h3>
                    <p className="sample-helper-text mb-4">
                      We&apos;ll prepare your market size, 10 verified target
                      contacts, and 3 sample messages for{" "}
                      <strong className="text-dark">{email}</strong> within 48
                      hours.
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline-secondary rounded-3 px-4 py-2 fw-medium"
                      onClick={resetForm}
                    >
                      Submit another market
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    {/* 3-Step Indicator */}
                    <div className="d-flex flex-wrap align-items-center gap-2 gap-sm-3 mb-4 pb-1">
                      {STEPS.map((item, idx) => {
                        const isActive = item.id === step;
                        const isDone = item.id < step;

                        return (
                          <div
                            key={item.id}
                            className="d-flex align-items-center gap-2"
                          >
                            <button
                              type="button"
                              onClick={() => {
                                if (item.id <= step) setStep(item.id);
                              }}
                              className="btn p-0 border-0 bg-transparent d-inline-flex align-items-center gap-2"
                            >
                              <span
                                className={`sample-step-num rounded-circle d-inline-flex align-items-center justify-content-center fw-semibold ${isActive || isDone
                                  ? "step-num-active text-white"
                                  : "step-num-idle"
                                  }`}
                              >
                                {item.id}
                              </span>
                              <span
                                className={`sample-step-label ${isActive ? "step-label-active fw-semibold" : "step-label-idle"
                                  }`}
                              >
                                {item.label}
                              </span>
                            </button>
                            {idx < STEPS.length - 1 && (
                              <span
                                className="sample-step-divider d-none d-sm-inline-block"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {step === 1 && (
                      <>
                        <h3 className="sample-form-heading fw-semibold mb-3">
                          Where should we send your 10 sample leads?
                        </h3>

                        <label
                          htmlFor="sample-work-email"
                          className="sample-field-label d-block fw-semibold mb-2"
                        >
                          Work email
                        </label>
                        <div className="sample-input-group rounded-3 border d-flex align-items-center gap-2 px-3 mb-3">
                          <LuMail size={16} className="sample-input-icon flex-shrink-0" />
                          <input
                            id="sample-work-email"
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.com"
                            className="sample-input w-100  py-2"
                          />
                        </div>
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <h3 className="sample-form-heading fw-semibold mb-3">
                          Who are your ideal buyers?
                        </h3>

                        <label
                          htmlFor="sample-target-role"
                          className="sample-field-label d-block fw-medium mb-2"
                        >
                          Decision-maker titles &amp; company type
                        </label>
                        <div className="sample-input-group rounded-3 border px-3 mb-3">
                          <input
                            id="sample-target-role"
                            type="text"
                            required
                            value={targetRole}
                            onChange={(e) => setTargetRole(e.target.value)}
                            placeholder="e.g. VP Sales at B2B SaaS (20–200 employees)"
                            className="sample-input w-100 border-0 py-2 bg-transparent"
                          />
                        </div>
                      </>
                    )}

                    {step === 3 && (
                      <>
                        <h3 className="sample-form-heading fw-semibold mb-3">
                          Which market should Sami scan?
                        </h3>

                        <label
                          htmlFor="sample-market-info"
                          className="sample-field-label d-block fw-medium mb-2"
                        >
                          Geography, industry, or website
                        </label>
                        <div className="sample-input-group rounded-3 border px-3 mb-3">
                          <input
                            id="sample-market-info"
                            type="text"
                            required
                            value={marketInfo}
                            onChange={(e) => setMarketInfo(e.target.value)}
                            placeholder="e.g. US & UK Fintech · yourcompany.com"
                            className="sample-input w-100 border-0 py-2 bg-transparent"
                          />
                        </div>
                      </>
                    )}

                    <button
                      type="submit"
                      className="btn sample-submit-btn w-100 rounded-3 p-3 d-flex align-items-center justify-content-between text-white fw-semibold mb-3"
                    >
                      <span>
                        {step < 3
                          ? "Get my 10 sample leads"
                          : "Send my 10 sample leads"}
                      </span>
                      <span className="sample-btn-arrow rounded-2 d-inline-flex align-items-center justify-content-center">
                        <LuArrowRight size={15} />
                      </span>
                    </button>

                    <p className="sample-helper-text mb-3">
                      Next: who you sell to, then your market. Under a minute in
                      all.
                    </p>
                  </form>
                )}

                {/* Bottom Trust Row */}
                <div className="d-flex flex-wrap align-items-center gap-3 pt-3 border-top sample-trust-row">
                  <span className="d-inline-flex align-items-center gap-1">
                    <LuClock size={13} className="sample-trust-icon" />
                    <span>In 48 hours</span>
                  </span>
                  <span className="d-inline-flex align-items-center gap-1">
                    <LuCreditCard size={13} className="sample-trust-icon" />
                    <span>No card needed</span>
                  </span>
                  <span className="d-inline-flex align-items-center gap-1">
                    <LuLock size={13} className="sample-trust-icon" />
                    <span>No lock-in</span>
                  </span>
                </div>
              </div>

              {/* Right Dark Gradient Deliverables Column */}
              <div className="col-12 col-lg-6 sample-right-panel position-relative overflow-hidden p-4 p-lg-5 text-white d-flex flex-column justify-content-between">
                <div
                  className="sample-panel-glow position-absolute rounded-circle"
                  aria-hidden="true"
                />
                <div className="position-relative z-1">
                  <div className="sample-right-eyebrow text-uppercase fw-medium mb-2">
                    IN 48 HOURS, YOU GET
                  </div>
                  <h3 className="sample-right-title fw-semibold text-white mb-4">
                    10 sample leads
                    <br />
                    from your market.
                  </h3>

                  <div className="d-flex flex-column">
                    {DELIVERABLES.map((item, idx) => (
                      <div
                        key={item.number}
                        className={`d-flex align-items-start gap-3 py-3 ${idx < DELIVERABLES.length - 1 ? "sample-right-divider" : ""
                          }`}
                      >
                        <span className="sample-item-num fw-semibold flex-shrink-0 pt-1">
                          {item.number}
                        </span>
                        <div>
                          <div className="sample-item-title fw-semibold text-white">
                            {item.title}
                          </div>
                          <p className="sample-item-desc fw-normal mb-0">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="sample-right-footnote position-relative z-1 fw-normal mb-0 pt-4">
                  No emails or phone numbers in the sample. Those come with a
                  package.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
