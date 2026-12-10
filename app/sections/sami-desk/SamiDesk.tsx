"use client";

import { useState } from "react";
import { FiBell, FiCheck, FiChevronDown, FiExternalLink, FiX } from "react-icons/fi";
import "./page.css";

interface DeskTabItem {
  num: string;
  label: string;
  heading: string;
  description: string;
  features: string[];
  statValue: string;
  statLabel: string;
  statSub?: string;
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
    heading: "No fixed sequences. Every lead gets its own next move.",
    description:
      "Sami reads the conversation and decides the move, the channel and the day. When a hot lead goes quiet, it tells you to pick up the phone.",
    features: ["NEXT-BEST MOVE", "CALL PROMPTS", "PIVOT WHEN IT GOES QUIET"],
    statValue: "0",
    statLabel: "FIXED SEQUENCES",
    bannerText:
      "22 leads currently being researched and drafted by Sami with CRM context attached.",
    bannerAction: "Review drafts",
  },
  {
    num: "03",
    label: "Replies handled",
    heading: "Every reply read, understood and answered.",
    description:
      "\"Email me\" starts the email follow-ups by itself. An out-of-office moves them to the date the prospect gave. An objection gets an answer, drafted and checked.",
    features: ["REPLY SORTING", "OUT-OF-OFFICE RESCHEDULING", "CHECKED DRAFTS"],
    statValue: "96%",
    statLabel: "OF PROSPECTS HANDLED WITHOUT A PERSON",
    statSub: "One campaign: 77 of 1,760 prospects reached a person.",
    bannerText:
      "9 high-priority replies need your quick sign-off. 3 threads flagged as overdue.",
    bannerAction: "Open queue",
  },
  {
    num: "04",
    label: "One hour a day",
    heading: "Run your whole pipeline in an hour a day.",
    description:
      "Routine messages are checked and cleared for you. You see only the prospects that need a judgment call, approve them in one batch, and each sends at the right hour in the prospect's time zone.",
    features: ["BATCH APPROVAL", "TIME-ZONE SENDING", "SAFE DAILY LIMITS"],
    statValue: "1 hour",
    statLabel: "A DAY TO CLEAR THE DESK",
    bannerText:
      "Today's batch is ready. Approve remaining drafts to queue them for local morning windows.",
    bannerAction: "Approve all",
  },
  {
    num: "05",
    label: "Past the meeting",
    heading: "It doesn't stop at “meeting booked”.",
    description:
      "Meeting, proposal and closure each have their own stage and follow-up date. Reminders go out 24 hours and 1 hour before every meeting, and follow-ups go after it.",
    features: ["STAGE BOARD", "MEETING REMINDERS", "POST-MEETING FOLLOW-UPS"],
    statValue: "24h + 1h",
    statLabel: "REMINDERS BEFORE EVERY MEETING",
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
            <span className="sami-desk-title-accent">from one desk.</span>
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
              {currentTab.statSub ? (
                <div className="sami-desk-stat-sub">{currentTab.statSub}</div>
              ) : null}
            </div>
          </div>

          {/* Right Column: App UI Mockup */}
          <div className="sami-desk-mockup-frame" aria-label="Sami Desk interface preview">
            {activeIndex === 1 ? (
              <div className="coach-card">
                <div className="coach-header">
                  <div className="coach-header-top">
                    <div className="coach-profile">
                      <span className="coach-avatar">MI</span>
                      <div>
                        <div className="coach-name-row">
                          <span className="coach-name">Mahmoud</span>
                          <span className="mockup-pill is-green">Connected</span>
                        </div>
                        <div className="coach-role">
                          CIO · Informatics Development · Riyadh, KSA
                        </div>
                      </div>
                    </div>
                    <span className="coach-close-btn" aria-hidden="true">
                      <FiX size={11} />
                    </span>
                  </div>

                  <div className="coach-actions-row">
                    <span className="coach-pill-btn is-purple">Move to nurture</span>
                    <span className="coach-pill-btn is-navy">Ask Sami to find this lead</span>
                    <span className="coach-pill-btn">
                      LinkedIn <FiExternalLink size={8} />
                    </span>
                    <span className="coach-pill-btn">
                      CRM record <FiExternalLink size={8} />
                    </span>
                  </div>

                  <div className="coach-tags-row">
                    <span className="mockup-pill is-red">CRM Hot</span>
                    <span className="coach-tag-purple">LinkedIn · Raavish ID</span>
                    <span>
                      <span className="coach-source-dot" />
                      DM2 replied 13 Nov · Source: GCC T1 KSA
                    </span>
                  </div>
                </div>

                <div className="coach-crm-bar">
                  <div className="coach-crm-field">
                    <span className="coach-crm-label">NEXT FOLLOW-UP</span>
                    <span className="coach-crm-box">17 / 11 / 2026</span>
                  </div>
                  <div className="coach-crm-field">
                    <span className="coach-crm-label">CRM STATUS</span>
                    <span className="coach-crm-box">
                      Hot <FiChevronDown size={9} />
                    </span>
                  </div>
                  <span className="coach-crm-saved">saved to CRM 10:31 · by Sami</span>
                </div>

                <div className="coach-body">
                  <div className="coach-panel">
                    <div className="coach-panel-eyebrow">
                      <span className="coach-panel-dot" />
                      <span>WHY IT&apos;S HERE</span>
                    </div>
                    <div className="coach-why-title">Answer his NPHIES timeline question</div>
                    <div className="coach-why-grid">
                      <span className="coach-why-key">WAITING</span>
                      <span className="coach-why-val">26 hours</span>
                      <span className="coach-why-key">FROM</span>
                      <span className="coach-why-val">Raavish ID · reply to DM2</span>
                      <span className="coach-why-key">NEXT</span>
                      <span className="coach-why-val">Approve Sami&apos;s draft, or edit it first</span>
                    </div>
                  </div>

                  <div className="coach-panel">
                    <div className="coach-panel-eyebrow">
                      <span className="coach-panel-dot" />
                      <span>CONVERSATION</span>
                    </div>
                    <div className="coach-channel-tabs">
                      <span className="coach-channel-tab is-active">LinkedIn 4</span>
                      <span className="coach-channel-tab">Email 0</span>
                      <span className="coach-channel-tab">Upwork 0</span>
                      <span className="coach-channel-tab">Call 0</span>
                    </div>

                    <div className="coach-thread">
                      <div className="coach-thread-date">Connected 4 Nov · Raavish ID</div>
                      <div className="coach-msg-out">
                        <div className="coach-msg-out-meta">You · DM2 · 11 Nov</div>
                        <div className="coach-msg-text">
                          Saw the new outpatient wing. Are claims going through NPHIES from day one there?
                        </div>
                      </div>
                      <div className="coach-msg-in">
                        <div className="coach-msg-in-meta">Mahmoud · 13 Nov 08:12</div>
                        <div className="coach-msg-text">
                          Yes, that&apos;s the plan. How long does integration usually take for a group like ours? We have 3 hospitals.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : activeIndex === 2 ? (
              <div className="coach-card">
                <div className="coach-body">
                  <div className="coach-panel">
                    <div className="coach-why-grid" style={{ marginTop: 0 }}>
                      <span className="coach-why-key">NEXT</span>
                      <span className="coach-why-val">Approve Sami&apos;s draft, or edit it first</span>
                    </div>
                  </div>

                  <div className="coach-panel">
                    <div className="coach-panel-eyebrow">
                      <span className="coach-panel-dot" />
                      <span>CONVERSATION</span>
                    </div>
                    <div className="coach-channel-tabs">
                      <span className="coach-channel-tab is-active">LinkedIn 4</span>
                      <span className="coach-channel-tab">Email 0</span>
                      <span className="coach-channel-tab">Upwork 0</span>
                      <span className="coach-channel-tab">Call 0</span>
                    </div>

                    <div className="coach-thread">
                      <div className="coach-thread-date">Connected 4 Nov · Raavish ID</div>
                      <div className="coach-msg-out">
                        <div className="coach-msg-out-meta">You · DM2 · 11 Nov</div>
                        <div className="coach-msg-text">
                          Saw the new outpatient wing. Are claims going through NPHIES from day one there?
                        </div>
                      </div>
                      <div className="coach-msg-in">
                        <div className="coach-msg-in-meta">Mahmoud · 13 Nov 08:12</div>
                        <div className="coach-msg-text">
                          Yes, that&apos;s the plan. How long does integration usually take for a group like ours? We have 3 hospitals.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="draft-card">
                    <div className="draft-card-header">
                      <span className="draft-card-title">
                        <span className="draft-card-dot" />
                        <span>LinkedIn message</span>
                      </span>
                      <span className="draft-card-qa">
                        QA passed · Raavish ID · next slot 14:00 IST
                      </span>
                    </div>

                    <div className="draft-card-to">
                      <span className="draft-card-to-label">TO</span>
                      <span className="draft-card-to-val">Mahmoud · Informatics Development</span>
                    </div>

                    <div className="draft-card-body">
                      Hi Mahmoud, for 3 hospitals it&apos;s usually [8-12] weeks: eligibility and claims first, then pre-auth. Most of the time goes into mapping your HIS codes. Which HIS are you running today?
                    </div>

                    <div className="draft-card-footer">
                      <span className="draft-word-pill">31 words · OK</span>
                      <div className="draft-actions">
                        <span className="draft-btn">Copy</span>
                        <span className="draft-btn">Edit</span>
                        <span className="draft-btn is-approve">Approve message</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="coach-footer-bar">
                  <div className="coach-footer-left">
                    <span className="coach-footer-pill">Save edits</span>
                    <span className="coach-footer-pill">Snooze 2 days</span>
                  </div>
                  <span className="coach-done-btn">
                    <FiCheck size={10} />
                    <span>Done, I handled it</span>
                  </span>
                </div>
              </div>
            ) : activeIndex === 3 ? (
              <div className="coach-card is-queue">
                <div className="queue-header">
                  <div className="queue-header-top">
                    <div className="queue-title">Send queue · 14 approved</div>
                    <span className="coach-close-btn" aria-hidden="true">
                      <FiX size={11} />
                    </span>
                  </div>
                  <div className="queue-legend">
                    <span className="queue-legend-item">
                      <span className="queue-dot is-purple" />
                      <span>LinkedIn</span>
                    </span>
                    <span className="queue-legend-item">
                      <span className="queue-dot is-blue" />
                      <span>Email</span>
                    </span>
                    <span className="queue-legend-item">
                      <span className="queue-dot is-green" />
                      <span>Upwork</span>
                    </span>
                    <span className="queue-legend-item">
                      <span className="queue-dot is-amber" />
                      <span>Sami</span>
                    </span>
                  </div>
                </div>

                <div className="queue-body">
                  <div className="queue-group">
                    <div className="queue-group-header">
                      <span className="queue-group-left">
                        <span>LinkedIn</span>
                        <span className="queue-count-badge">9</span>
                      </span>
                      <span className="queue-group-meta">
                        replies and DMs you approved · Raavish, Mukesh, Aishwarya ▾
                      </span>
                    </div>

                    <div className="queue-group-content">
                      <div className="queue-slot-label">TODAY 14:00 IST · RIYADH / DUBAI</div>

                      <div className="queue-item">
                        <div className="queue-item-top">
                          <span>
                            <span className="queue-item-name">Mahmoud</span>
                            <span className="queue-item-org">Informatics Development</span>
                          </span>
                          <span className="queue-item-source">reply · Raavish ID</span>
                        </div>
                        <div className="queue-msg-box">
                          Hi Mahmoud, for 3 hospitals it&apos;s usually [8-12] weeks: eligibility and claims first, then pre-auth. Most of the time goes into mapping your HIS codes. Which HIS are you running today?
                        </div>
                        <div className="queue-item-actions">
                          <span className="queue-btn">Edit</span>
                          <span className="queue-btn">Hold</span>
                          <span className="queue-btn is-send">Send now</span>
                        </div>
                      </div>

                      <div className="queue-item">
                        <div className="queue-item-top">
                          <span>
                            <span className="queue-item-name">Al Noor Clinics</span>
                            <span className="queue-item-org">Dubai</span>
                          </span>
                          <span className="queue-item-source">DM1 · Raavish ID</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="queue-collapsed is-blue">
                    <span className="queue-collapsed-left">
                      <span>Email</span>
                      <span className="queue-count-badge">4</span>
                    </span>
                    <span className="queue-group-meta">
                      replies and steps from your mailboxes ▸
                    </span>
                  </div>

                  <div className="queue-collapsed is-green">
                    <span className="queue-collapsed-left">
                      <span>Upwork</span>
                      <span className="queue-count-badge">1</span>
                    </span>
                    <span className="queue-group-meta">
                      drafts you approved · Raavish ID ▸
                    </span>
                  </div>
                </div>
              </div>
            ) : activeIndex === 4 ? (
              <div className="pipeline-card">
                <div className="pipeline-header">
                  <div className="pipeline-title">Pipeline</div>
                  <div className="pipeline-preview-label">DESIGN PREVIEW · ILLUSTRATIVE</div>
                </div>

                <div className="pipeline-columns">
                  <div className="pipeline-col">
                    <div className="pipeline-col-header">
                      <span>Meeting</span>
                      <span className="pipeline-col-badge is-indigo">2</span>
                    </div>
                    <div className="pipeline-item">
                      <div className="pipeline-item-role">Head of Operations</div>
                      <div className="pipeline-item-company">Logistics firm</div>
                      <span className="pipeline-item-tag is-indigo">
                        Thu 4:30 pm · reminders set
                      </span>
                    </div>
                    <div className="pipeline-item">
                      <div className="pipeline-item-role">Founder</div>
                      <div className="pipeline-item-company">Fintech</div>
                      <span className="pipeline-item-tag is-indigo">
                        Mon 11:00 am · reminders set
                      </span>
                    </div>
                  </div>

                  <div className="pipeline-col">
                    <div className="pipeline-col-header">
                      <span>Proposal</span>
                      <span className="pipeline-col-badge is-amber">2</span>
                    </div>
                    <div className="pipeline-item">
                      <div className="pipeline-item-role">VP Sales</div>
                      <div className="pipeline-item-company">Software company</div>
                      <span className="pipeline-item-tag is-amber">Follow up Friday</span>
                    </div>
                    <div className="pipeline-item">
                      <div className="pipeline-item-role">CTO</div>
                      <div className="pipeline-item-company">Health-tech</div>
                      <span className="pipeline-item-tag is-amber">Sent · follow up Tuesday</span>
                    </div>
                  </div>

                  <div className="pipeline-col">
                    <div className="pipeline-col-header">
                      <span>Closure</span>
                      <span className="pipeline-col-badge is-green">1</span>
                    </div>
                    <div className="pipeline-item">
                      <div className="pipeline-item-role">COO</div>
                      <div className="pipeline-item-company">Manufacturing</div>
                      <span className="pipeline-item-tag is-green">
                        Contract out · follow up Wed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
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
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
