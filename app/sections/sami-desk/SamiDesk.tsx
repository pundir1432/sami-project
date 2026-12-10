"use client";

import { useState } from "react";
import { FiBell, FiChevronDown } from "react-icons/fi";
import "./page.css";

interface DeskTabItem {
  num: string;
  label: string;
  heading: string;
  description: string;
  features: string[];
  statValue: string;
  statLabel: string;
  bannerText: string;
  bannerAction: string;
}

const DESK_TABS: DeskTabItem[] = [
  {
    num: "01",
    label: "One desk",
    heading: "Hundreds of LinkedIn accounts. Thousands of mailboxes. One desk.",
    description:
      "All the sending runs in the background. Everyone who replies, on any account or channel, lands in one place where you run the business.",
    features: ["UNIFIED INBOX", "BACKGROUND SENDING", "MAILBOX HEALTH"],
    statValue: "100K+",
    statLabel: "TOUCHPOINTS A MONTH",
    bannerText:
      "14 approved are queued. Sami sends them in each country's working morning. Next slot 14:00 IST.",
    bannerAction: "Send now",
  },
  {
    num: "02",
    label: "A coach on every lead",
    heading: "Every lead arrives with context, history, and a suggested next move.",
    description:
      "Sami reads the full thread across LinkedIn, email, and Upwork, pulls CRM notes, and prepares a tailored reply before you even open the card.",
    features: ["LEAD CONTEXT", "AI DRAFTING", "CRM SYNC"],
    statValue: "100%",
    statLabel: "REPLIES PRE-DRAFTED",
    bannerText:
      "22 leads currently being researched and drafted by Sami with CRM context attached.",
    bannerAction: "Review drafts",
  },
  {
    num: "03",
    label: "Replies handled",
    heading: "Zero dropped threads. Every positive reply gets a fast, accurate response.",
    description:
      "Follow-ups, scope questions, and pricing requests are triaged by urgency so hot deals never sit waiting in a forgotten inbox.",
    features: ["PRIORITY TRIAGE", "INSTANT ALERTS", "SLA TRACKING"],
    statValue: "<15m",
    statLabel: "MEDIAN RESPONSE TIME",
    bannerText:
      "9 high-priority replies need your quick sign-off. 3 threads flagged as overdue.",
    bannerAction: "Open queue",
  },
  {
    num: "04",
    label: "One hour a day",
    heading: "Approve the day's queue in one sitting, then let Sami run the rest.",
    description:
      "Instead of babysitting campaigns across twelve browser tabs, review what needs your judgment once and let local-timezone scheduling handle delivery.",
    features: ["BATCH APPROVAL", "TIMEZONE SCHEDULING", "AUTO FOLLOW-UPS"],
    statValue: "1 hr",
    statLabel: "DAILY FOUNDER TIME",
    bannerText:
      "Today's batch is ready. Approve remaining drafts to queue them for local morning windows.",
    bannerAction: "Approve all",
  },
  {
    num: "05",
    label: "Past the meeting",
    heading: "From first touchpoint to booked call and clean pipeline handoff.",
    description:
      "Track every conversation from initial outreach through discovery calls, proposals, and CRM stages without manual data entry.",
    features: ["PIPELINE TRACKING", "CALL BOOKING", "REVENUE ATTRIBUTION"],
    statValue: "3.4x",
    statLabel: "MORE BOOKED MEETINGS",
    bannerText:
      "Pipeline synced with 180 active CRM deals and 8 active LinkedIn campaigns.",
    bannerAction: "View pipeline",
  },
];

const KPI_CARDS = [
  { num: "9", label: "NEEDS YOU", sub: "5 replies · 4 follow-ups", alert: false },
  { num: "22", label: "SAMI'S QUEUE", sub: "drafting", alert: false },
  { num: "3", label: "OVERDUE", sub: "worst: 6d · Mahmoud", alert: true },
  { num: "6", label: "FOLLOW-UPS DUE", sub: "today and overdue", alert: false },
  { num: "14", label: "WAITING TO SEND", sub: "next slot 14:00 IST", alert: false },
];

const SUB_TABS = [
  { label: "Needs you", count: "9", active: true },
  { label: "Sami's queue", count: "22", active: false },
  { label: "Upcoming", count: "31", active: false },
  { label: "All open", count: "53", active: false },
  { label: "Sent", count: "12", active: false },
  { label: "Replies", count: "23", active: false },
  { label: "LinkedIn campaigns", count: "8", active: false },
  { label: "Upwork", count: "6", active: false },
  { label: "CRM", count: "180", active: false },
  { label: "Reports", count: "", active: false },
  { label: "Pipeline", count: "", active: false },
  { label: "Run log", count: "", active: false },
];

export default function SamiDesk() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTab = DESK_TABS[activeIndex];

  return (
    <section className="sami-desk-section" id="sami-desk">
      <div className="sami-desk-container">
        {/* Top Header */}
        <div className="sami-desk-header">
          <div className="sami-desk-eyebrow">/ SAMI DESK</div>
          <h2 className="sami-desk-title">
            Run all your outbound
            <br />
            from one desk.
          </h2>
          <div aria-hidden="true" />
        </div>

        {/* 5-Step Pill Tabs */}
        <div className="sami-desk-tabs" role="tablist" aria-label="Sami Desk capabilities">
          {DESK_TABS.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`sami-desk-tab${isActive ? " is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="sami-desk-tab-num">{tab.num}</span>
                <span className="sami-desk-tab-label">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main Showcase Card */}
        <div className="sami-desk-card" role="tabpanel">
          {/* Left Column */}
          <div className="sami-desk-left">
            <div>
              <h3 className="sami-desk-card-heading">
                <span className="sami-desk-bullet" aria-hidden="true" />
                {currentTab.heading}
              </h3>
              <p className="sami-desk-card-desc">{currentTab.description}</p>

              <ul className="sami-desk-features">
                {currentTab.features.map((feat) => (
                  <li key={feat}>
                    <span className="plus" aria-hidden="true">
                      +
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sami-desk-stat-block">
              <div className="sami-desk-stat-value">{currentTab.statValue}</div>
              <div className="sami-desk-stat-pill">{currentTab.statLabel}</div>
            </div>
          </div>

          {/* Right Column: Sami Desk App UI Mockup */}
          <div className="sami-desk-mockup-frame" aria-label="Sami Desk interface preview">
            <div className="mockup-topbar">
              <div>
                <div className="mockup-brand-row">
                  <span className="mockup-brand-icon" aria-hidden="true">
                    ✦
                  </span>
                  <span className="mockup-brand-title">Sami Desk</span>
                </div>
                <div className="mockup-subtitle">
                  Last run Sat 14 Nov, 10:30 IST · 4 replies in · 12 sent by Sami · next run 14:00
                </div>
              </div>

              <div className="mockup-bell-btn" aria-hidden="true">
                <FiBell size={13} />
                <span className="mockup-bell-badge">3</span>
              </div>
            </div>

            <div className="mockup-actions">
              <span className="mockup-action-btn">Refresh messages</span>
              <span className="mockup-action-btn">Run reports</span>
              <span className="mockup-action-btn">LinkedIn queue</span>
              <span className="mockup-action-btn is-primary">Send approved (14)</span>
            </div>

            {/* 5 KPI Cards */}
            <div className="mockup-kpis">
              {KPI_CARDS.map((kpi) => (
                <div key={kpi.label} className="mockup-kpi-card">
                  <div className={`mockup-kpi-num${kpi.alert ? " is-alert" : ""}`}>{kpi.num}</div>
                  <div className="mockup-kpi-label">{kpi.label}</div>
                  <div className="mockup-kpi-sub">{kpi.sub}</div>
                </div>
              ))}
            </div>

            {/* White Inbox Workspace */}
            <div className="mockup-workspace">
              <div className="mockup-subtabs">
                {SUB_TABS.map((sub) => (
                  <span
                    key={sub.label}
                    className={`mockup-subtab${sub.active ? " is-active" : ""}`}
                  >
                    <span>{sub.label}</span>
                    {sub.count ? <span className="mockup-subtab-count">{sub.count}</span> : null}
                  </span>
                ))}
              </div>

              <div className="mockup-banner">
                <span className="mockup-banner-text">{currentTab.bannerText}</span>
                <span className="mockup-banner-btn">{currentTab.bannerAction}</span>
              </div>

              <div className="mockup-filters">
                <div className="mockup-filter-box is-search">
                  <span>Search name, company or message</span>
                </div>
                <div className="mockup-filter-box">
                  <span>All channels</span>
                  <FiChevronDown size={10} />
                </div>
                <div className="mockup-filter-box">
                  <span>All sources</span>
                  <FiChevronDown size={10} />
                </div>
                <div className="mockup-filter-box">
                  <span>All accounts</span>
                  <FiChevronDown size={10} />
                </div>
              </div>

              <div className="mockup-list-header">
                <span>REPLY WAITING</span>
                <span>3</span>
              </div>

              <div className="mockup-rows">
                {/* Row 1 */}
                <div className="mockup-row">
                  <div className="mockup-row-main">
                    <div className="mockup-row-top">
                      <span className="mockup-row-name">Mahmoud</span>
                      <span className="mockup-pill is-green">Connected</span>
                      <span className="mockup-row-company">Informatics Development · Riyadh</span>
                    </div>
                    <div className="mockup-row-subject">Answer his NPHIES timeline question</div>
                    <div className="mockup-row-preview">
                      Replied to DM2: &ldquo;How long does integration usually take for a group like ours? We have 3 hospitals.&rdquo;
                    </div>
                    <div className="mockup-row-meta">
                      <span className="mockup-drafted">
                        <span className="mockup-drafted-dot" />
                        Sami drafted
                      </span>
                      <span className="mockup-pill is-red">CRM Hot</span>
                      <span>in LinkedIn · Fri Tue 17 Nov</span>
                    </div>
                  </div>
                  <div className="mockup-row-aside">
                    <span className="mockup-pill is-red">2d waiting</span>
                    <span className="mockup-row-account">Account: ID</span>
                    <span className="mockup-review-btn">Review</span>
                  </div>
                </div>

                {/* Row 2 */}
                <div className="mockup-row">
                  <div className="mockup-row-main">
                    <div className="mockup-row-top">
                      <span className="mockup-row-name">Dr. Badjate</span>
                      <span className="mockup-row-company">Eye clinic · Nagpur</span>
                    </div>
                    <div className="mockup-row-subject">Send the clinic app scope he asked for</div>
                    <div className="mockup-row-preview">
                      Email reply: wants 3 options with a rough cost for each before Friday
                    </div>
                    <div className="mockup-row-meta">
                      <span className="mockup-drafted">
                        <span className="mockup-drafted-dot" />
                        Sami drafted
                      </span>
                      <span className="mockup-pill is-amber">CRM Warm</span>
                      <span>Email · Fri Wed 18 Nov</span>
                    </div>
                  </div>
                  <div className="mockup-row-aside">
                    <span className="mockup-pill is-amber">3h waiting</span>
                    <span className="mockup-row-account">manish@trymedical</span>
                    <span className="mockup-review-btn">Review</span>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="mockup-row">
                  <div className="mockup-row-main">
                    <div className="mockup-row-top">
                      <span className="mockup-row-name">EHR dashboard client</span>
                      <span className="mockup-row-company">Upwork · React + FHIR dashboard</span>
                    </div>
                    <div className="mockup-row-subject">Confirm the Monday interview slot</div>
                    <div className="mockup-row-preview">
                      &ldquo;Can you do a call Monday? Want to see a similar EHR dashboard you have built&rdquo;
                    </div>
                  </div>
                  <div className="mockup-row-aside">
                    <span className="mockup-pill is-gray">5h waiting</span>
                    <span className="mockup-row-account">Account: ID</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
