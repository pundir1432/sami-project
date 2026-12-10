"use client";

import { useState, type ReactNode } from "react";
import {
  LuBriefcase,
  LuCompass,
  LuLayers,
  LuMail,
  LuPenLine,
  LuSend,
  LuShieldCheck,
} from "react-icons/lu";
import "./page.css";

interface AgentStatusRow {
  label: string;
  badge: string;
  badgeTone: "done" | "call" | "checked";
}

interface AgentCardData {
  id: string;
  number: string;
  eyebrow: string;
  openEyebrow: string;
  name: string;
  description: string;
  icon: ReactNode;
  statusHeader: string;
  statusRows: AgentStatusRow[];
}

const AGENTS_DATA: AgentCardData[] = [
  {
    id: "campaign-manager",
    number: "01.",
    eyebrow: "SORTS",
    openEyebrow: "01 · SORTS",
    name: "Campaign Manager",
    description:
      "Puts every lead into one campaign, so nobody ever gets pitched twice.",
    icon: <LuLayers size={16} />,
    statusHeader: "CAMPAIGN MANAGER · THIS MORNING",
    statusRows: [
      { label: "284 prospects queued", badge: "DONE", badgeTone: "done" },
      { label: "Zero duplicate outreach", badge: "CHECKED", badgeTone: "checked" },
      { label: "3 active territories", badge: "CHECKED", badgeTone: "checked" },
    ],
  },
  {
    id: "coach",
    number: "02.",
    eyebrow: "DECIDES",
    openEyebrow: "02 · DECIDES",
    name: "Coach",
    description:
      "Picks who to contact, when to send, and which path fits each buyer.",
    icon: <LuCompass size={16} />,
    statusHeader: "COACH · THIS MORNING",
    statusRows: [
      { label: "Day 1 email path assigned", badge: "DONE", badgeTone: "done" },
      { label: "Time-zone slots locked", badge: "CHECKED", badgeTone: "checked" },
      { label: "2 stalled leads rerouted", badge: "CHECKED", badgeTone: "checked" },
    ],
  },
  {
    id: "writer",
    number: "03.",
    eyebrow: "WRITES",
    openEyebrow: "03 · WRITES",
    name: "Writer",
    description:
      "Drafts personalized email and LinkedIn messages from live prospect context.",
    icon: <LuPenLine size={16} />,
    statusHeader: "WRITER · THIS MORNING",
    statusRows: [
      { label: "48 tailored drafts ready", badge: "DONE", badgeTone: "done" },
      { label: "Role angles applied", badge: "CHECKED", badgeTone: "checked" },
      { label: "Follow-ups prepared", badge: "CHECKED", badgeTone: "checked" },
    ],
  },
  {
    id: "checker",
    number: "04.",
    eyebrow: "CHECKS",
    openEyebrow: "04 · CHECKS",
    name: "Checker",
    description:
      "Verifies every claim, tone, and deliverability rule before anything goes out.",
    icon: <LuShieldCheck size={16} />,
    statusHeader: "CHECKER · THIS MORNING",
    statusRows: [
      { label: "48 messages reviewed", badge: "DONE", badgeTone: "done" },
      { label: "0 spam flags detected", badge: "CHECKED", badgeTone: "checked" },
      { label: "Contact records verified", badge: "CHECKED", badgeTone: "checked" },
    ],
  },
  {
    id: "chief-of-staff",
    number: "05.",
    eyebrow: "OVERSEES",
    openEyebrow: "05 · OVERSEES",
    name: "Chief of Staff",
    description:
      "Checks that every agent did its job, clears the routine messages, and brings you only the prospects that need a person.",
    icon: <LuBriefcase size={16} />,
    statusHeader: "CHIEF OF STAFF · THIS MORNING",
    statusRows: [
      { label: "12 routine replies cleared", badge: "DONE", badgeTone: "done" },
      { label: "2 prospects need you", badge: "YOUR CALL", badgeTone: "call" },
      { label: "All agents finished their runs", badge: "CHECKED", badgeTone: "checked" },
    ],
  },
  {
    id: "sender",
    number: "06.",
    eyebrow: "SENDS",
    openEyebrow: "06 · SENDS",
    name: "Sender",
    description:
      "Sends cold emails and LinkedIn touches inside daily limits and warm-up schedules.",
    icon: <LuSend size={16} />,
    statusHeader: "SENDER · THIS MORNING",
    statusRows: [
      { label: "96 touches delivered", badge: "DONE", badgeTone: "done" },
      { label: "Warm-up pacing steady", badge: "CHECKED", badgeTone: "checked" },
      { label: "Daily cap respected", badge: "CHECKED", badgeTone: "checked" },
    ],
  },
  {
    id: "desk-agent",
    number: "07.",
    eyebrow: "RUNS THE DESK",
    openEyebrow: "07 · RUNS THE DESK",
    name: "Desk Agent",
    description:
      "Reads incoming replies, pauses sequences, honours opt-outs, and logs notes.",
    icon: <LuMail size={16} />,
    statusHeader: "DESK AGENT · THIS MORNING",
    statusRows: [
      { label: "14 replies sorted", badge: "DONE", badgeTone: "done" },
      { label: "Out-of-office dates set", badge: "CHECKED", badgeTone: "checked" },
      { label: "Opt-outs removed", badge: "CHECKED", badgeTone: "checked" },
    ],
  },
];

export default function TheAgents() {
  const [activeIndex, setActiveIndex] = useState(4);

  return (
    <section
      id="the-agents"
      className="the-agents-section position-relative overflow-hidden py-5 px-3 px-lg-4"
      aria-label="Seven AI agents"
    >
      <div className="the-agents-container mx-auto">
        {/* Top Section Header */}
        <div className="row align-items-start g-3 g-lg-4 mb-5">
          <div className="col-12 col-lg-5">
            <div className="agents-eyebrow fw-medium text-uppercase pt-lg-2">
              / THE AGENTS
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <h2 className="agents-title fw-semibold mb-3">
              Seven agents work every lead.{" "}
              <span className="agents-title-accent d-block">
                A person makes the calls.
              </span>
            </h2>
            <p className="agents-subtitle fw-normal mb-0">
              Each agent has one job and checks the one before it. A person still
              makes the judgment calls: your rep on Engine, our operator on
              Managed.
            </p>
          </div>
        </div>

        {/* 7-Agent Interactive Cards Row */}
        <div className="agents-track d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-3">
          {AGENTS_DATA.map((agent, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={agent.id}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                className={`agent-card p-2 bg-white border d-flex flex-column ${isActive
                  ? "agent-card-open"
                  : "agent-card-closed justify-content-between"
                  }`}
              >
                {isActive ? (
                  <>
                    {/* Expanded Gradient Status Panel */}
                    <div className="agent-status-panel p-3 mb-3 text-white">
                      <div className="agent-status-header text-uppercase mb-3">
                        {agent.statusHeader}
                      </div>

                      <div className="d-flex flex-column gap-2 mb-3">
                        {agent.statusRows.map((row) => (
                          <div
                            key={row.label}
                            className="agent-status-row rounded-2 px-2 py-2 d-flex align-items-center justify-content-between gap-2"
                          >
                            <span className="agent-status-label text-white">
                              {row.label}
                            </span>
                            <span
                              className={`agent-status-badge rounded-pill px-2 py-1 pt-2 fw-semibold text-uppercase flex-shrink-0 ${row.badgeTone === "call"
                                ? "status-badge-pink"
                                : row.badgeTone === "done"
                                  ? "status-badge-green"
                                  : "status-badge-blue"
                                }`}
                            >
                              {row.badge}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="agent-status-footer text-uppercase">
                        ILLUSTRATIVE
                      </div>
                    </div>

                    {/* Expanded Card Copy */}
                    <div className="px-2 pb-1 d-flex flex-column flex-grow-1">
                      <span className="agent-icon-box rounded-3 d-inline-flex align-items-center justify-content-center mb-2">
                        {agent.icon}
                      </span>
                      <div className="agent-role-tag text-uppercase fw-medium mb-1">
                        {agent.openEyebrow}
                      </div>
                      <h3 className="agent-open-name fw-semibold mb-3">
                        {agent.name}
                      </h3>
                      <p className="agent-open-desc fw-normal mt-auto mb-1">
                        {agent.description}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Collapsed Number */}
                    <div className="agent-number fw-medium">{agent.number}</div>

                    {/* Collapsed Footer */}
                    <div>
                      <span className="agent-icon-box rounded-3 d-inline-flex align-items-center justify-content-center mb-2">
                        {agent.icon}
                      </span>
                      <div className="agent-role-tag text-uppercase fw-medium mb-1">
                        {agent.eyebrow}
                      </div>
                      <h3 className="agent-closed-name fw-semibold mb-0">
                        {agent.name}
                      </h3>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        <div className="agents-footnote text-uppercase mt-4">
          ILLUSTRATIVE EXAMPLE
        </div>
      </div>
    </section>
  );
}
