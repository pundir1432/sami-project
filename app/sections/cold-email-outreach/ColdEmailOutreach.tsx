import type { ReactNode } from "react";
import {
  LuCheck,
  LuCompass,
  LuEye,
  LuMail,
  LuMessageSquare,
  LuSend,
  LuThumbsUp,
  LuUser,
  LuUserPlus,
} from "react-icons/lu";
import "./page.css";

interface ReplyItem {
  id: string;
  initials: string;
  avatarTone: string;
  role: string;
  status: string;
  statusTone: string;
  quote: string;
  time: string;
  action: string;
}

const REPLY_ITEMS: ReplyItem[] = [
  {
    id: "ho",
    initials: "HO",
    avatarTone: "avatar-green",
    role: "Head of Operations · Logistics",
    status: "INTERESTED",
    statusTone: "badge-green",
    quote: '"Yes, send them over."',
    time: "9:41",
    action: "Reply drafted for approval",
  },
  {
    id: "vp",
    initials: "VP",
    avatarTone: "avatar-amber",
    role: "VP Sales · Software",
    status: "NOT NOW",
    statusTone: "badge-amber",
    quote: '"Not this quarter. Try me in March."',
    time: "9:12",
    action: "Follow-up moved to March",
  },
  {
    id: "ct",
    initials: "CT",
    avatarTone: "avatar-blue",
    role: "CTO · Health-tech",
    status: "OUT OF OFFICE",
    statusTone: "badge-blue",
    quote: "Out of office until Monday",
    time: "8:55",
    action: "Sequence paused until Monday",
  },
  {
    id: "fd",
    initials: "FD",
    avatarTone: "avatar-gray",
    role: "Founder · Fintech",
    status: "OPT-OUT",
    statusTone: "badge-gray",
    quote: '"Please take me off your list."',
    time: "8:30",
    action: "Removed from every sequence",
  },
];

interface FlowNodeProps {
  eyebrow: string;
  title: string;
  icon: ReactNode;
  variant?: "light" | "dark" | "pink";
  className?: string;
}

function FlowNode({
  eyebrow,
  title,
  icon,
  variant = "light",
  className = "",
}: FlowNodeProps) {
  const cardClass =
    variant === "pink"
      ? "flow-node-pink text-white"
      : variant === "dark"
        ? "flow-node-dark text-white"
        : "flow-node-light bg-white";

  return (
    <div
      className={`flow-node rounded-3 d-flex align-items-center gap-2 px-3 py-2 ${cardClass} ${className}`}
    >
      {variant !== "pink" && (
        <span
          className={`flow-node-icon rounded-2 d-inline-flex align-items-center justify-content-center flex-shrink-0 ${variant === "dark" ? "flow-icon-dark" : "flow-icon-light"
            }`}
          aria-hidden="true"
        >
          {icon}
        </span>
      )}
      <div className={variant === "pink" ? "text-center w-100" : "overflow-hidden"}>
        <div
          className={`flow-node-eyebrow text-uppercase fw-medium ${variant === "pink"
            ? "text-white-50"
            : variant === "dark"
              ? "flow-eyebrow-dark"
              : "flow-eyebrow-light"
            }`}
        >
          {eyebrow}
        </div>
        <div className="flow-node-title fw-semibold text-truncate">{title}</div>
      </div>
    </div>
  );
}

export default function ColdEmailOutreach() {
  return (
    <section
      id="cold-email"
      className="cold-email-outreach-section position-relative overflow-hidden py-5 px-3 px-lg-4"
      aria-label="Cold email and LinkedIn outreach"
    >
      <div className="cold-email-container mx-auto">
        {/* Top Section Header */}
        <div className="row align-items-start g-3 g-lg-4 mb-5">
          <div className="col-12 col-lg-5">
            <div className="cold-email-eyebrow fw-medium text-uppercase pt-lg-2">
              / COLD EMAIL AND LINKEDIN
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <h2 className="cold-email-title fw-semibold text-white mb-3">
              Cold email marketing and <br /> LinkedIn outreach,{" "}
              <span className="cold-email-accent">run for you.</span>
            </h2>
            <p className="cold-email-subtitle fw-normal mb-0">
              Most cold email fails before anyone reads it. Sami handles the
              setup, the sending and the inbox.
            </p>
          </div>
        </div>

        {/* Cadence Flow Subsection */}
        <div className="mb-5">
          <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
            <div>
              <h3 className="cold-sub-title fw-medium text-white mb-1">
                One prospect, two ways through
              </h3>
              <p className="cold-sub-desc fw-normal mb-0">
                The Coach picks the path for each prospect and switches when one
                stalls. A reply at any step stops the sequence.
              </p>
            </div>

            <div className="d-flex align-items-center gap-4 flex-shrink-0">
              <div className="d-flex align-items-center gap-2">
                <span className="legend-line legend-solid" aria-hidden="true" />
                <span className="legend-text">Path taken</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <span className="legend-line legend-dashed" aria-hidden="true" />
                <span className="legend-text">Other path, ready</span>
              </div>
            </div>
          </div>

          {/* Desktop Flowchart Diagram */}
          <div className="flow-diagram-stage position-relative d-none d-lg-block">
            {/* SVG Connector Layer */}
            <svg
              className="w-100 h-100 d-block"
              viewBox="0 0 1160 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Chief of Staff vertical supervisory lines */}
              <path d="M 267 56 V 175" stroke="#E0105A" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 4" />
              <path d="M 528 56 V 92" stroke="#E0105A" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 4" />
              <path d="M 729 56 V 92" stroke="#E0105A" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 4" />
              <path d="M 929 56 V 92" stroke="#E0105A" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 4" />
              <path d="M 1105 56 V 175" stroke="#E0105A" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 4" />

              {/* Entry connectors */}
              <path d="M 162 205 H 186" stroke="#4F6BFF" strokeWidth="1.5" />
              <path d="M 348 205 H 370" stroke="#4F6BFF" strokeWidth="1.5" />

              {/* Path 1 (Solid Blue) */}
              <path d="M 424 205 C 438 205 434 122 447 122" stroke="#4F6BFF" strokeWidth="1.6" />
              <path d="M 609 122 H 647" stroke="#4F6BFF" strokeWidth="1.6" />
              <path d="M 810 122 H 848" stroke="#4F6BFF" strokeWidth="1.6" />
              <path d="M 1010 122 C 1030 122 1028 198 1050 198" stroke="#4F6BFF" strokeWidth="1.6" />

              {/* Path 2 (Dashed Slate) */}
              <path d="M 424 205 C 438 205 434 288 447 288" stroke="#4E5676" strokeWidth="1.3" strokeDasharray="4 4" />
              <path d="M 609 288 H 647" stroke="#4E5676" strokeWidth="1.3" strokeDasharray="4 4" />
              <path d="M 810 288 H 848" stroke="#4E5676" strokeWidth="1.3" strokeDasharray="4 4" />
              <path d="M 1010 288 C 1030 288 1028 212 1050 212" stroke="#4E5676" strokeWidth="1.3" strokeDasharray="4 4" />

              {/* Vertical Cross-Path Connectors */}
              <path d="M 729 152 V 258" stroke="#4E5676" strokeWidth="1.2" strokeDasharray="3 4" />
              <path d="M 929 152 V 258" stroke="#4E5676" strokeWidth="1.2" strokeDasharray="3 4" />
            </svg>

            {/* Chief of Staff Top Bar */}
            <div className="flow-supervisor-bar position-absolute rounded-pill d-flex align-items-center justify-content-between px-3">
              <div className="d-flex align-items-center gap-2">
                <span className="flow-supervisor-icon rounded-circle d-inline-flex align-items-center justify-content-center">
                  <LuEye size={13} />
                </span>
                <span className="flow-supervisor-tag text-uppercase fw-medium" >
                  CHIEF OF STAFF
                </span>
                <span className="flow-supervisor-text text-white fw-medium">
                  watches every step
                </span>
              </div>
              <span className="flow-supervisor-note">
                Pauses or reroutes a prospect when something looks off
              </span>
            </div>

            {/* Branch Labels */}
            <div className="flow-path-label flow-path-1 position-absolute text-uppercase" style={{ color: "#8D9BFF" }}>
              PATH 1 · EMAIL FIRST
            </div>
            <div className="flow-path-label flow-path-2 position-absolute text-uppercase" style={{ color: "#B4BAF0" }}>
              PATH 2 · LINKEDIN FIRST
            </div>
            <div className="flow-cross-label flow-cross-1 position-absolute text-uppercase" style={{ color: "#B4BAF0" }}>
              SWITCHES IF THE
              <br />
              REQUEST ISN&apos;T ACCEPTED
            </div>
            <div className="flow-cross-label flow-cross-2 position-absolute text-uppercase" style={{ color: "#B4BAF0" }}>
              ADDS A TOUCH
              <br />
              IF IT GOES QUIET
            </div>

            {/* Entry Nodes */}
            <FlowNode
              eyebrow="PROSPECT"
              title="Enters Sami"
              icon={<LuUser size={15} />}
              className="position-absolute flow-pos-entry-1"
            />
            <FlowNode
              eyebrow="DAY 1"
              title="Cold email"
              icon={<LuMail size={15} />}
              className="position-absolute flow-pos-entry-2"
            />

            {/* Coach Decides Center Node */}
            <div className="flow-coach-wrap position-absolute d-flex flex-column align-items-center">
              <div className="flow-coach-circle rounded-circle d-flex align-items-center justify-content-center text-white">
                <LuCompass size={22} />
              </div>
              <span className="flow-coach-label text-uppercase text-center mt-2" style={{ color: "#8D9BFF" }}>
                COACH
                <br />
                DECIDES
              </span>
            </div>

            {/* Path 1 Nodes */}
            <FlowNode
              eyebrow="DAY 3"
              title="Follow-up email"
              icon={<LuMail size={15} />}
              className="position-absolute flow-pos-p1-1"
            />
            <FlowNode
              eyebrow="DAY 5"
              title="Connection request"
              icon={<LuUserPlus size={15} />}
              className="position-absolute flow-pos-p1-2"
            />
            <FlowNode
              eyebrow="DAY 8"
              title="LinkedIn message"
              icon={<LuMessageSquare size={15} />}
              className="position-absolute flow-pos-p1-3"
            />

            {/* Path 2 Nodes */}
            <FlowNode
              eyebrow="DAY 3"
              title="LinkedIn InMail"
              icon={<LuSend size={15} />}
              variant="dark"
              className="position-absolute flow-pos-p2-1"
            />
            <FlowNode
              eyebrow="DAY 6"
              title="Comment on a post"
              icon={<LuMessageSquare size={15} />}
              variant="dark"
              className="position-absolute flow-pos-p2-2"
            />
            <FlowNode
              eyebrow="DAY 9"
              title="Endorse a skill"
              icon={<LuThumbsUp size={15} />}
              variant="dark"
              className="position-absolute flow-pos-p2-3"
            />

            {/* Meeting Exit Node */}
            <FlowNode
              eyebrow="REPLY"
              title="Meeting"
              icon={<LuCheck size={15} />}
              variant="pink"
              className="position-absolute flow-pos-meeting"
            />
          </div>

          {/* Mobile / Tablet Cadence Stack */}
          <div className="d-lg-none d-flex flex-column gap-3">
            <div className="flow-supervisor-bar rounded-4 p-3">
              <div className="d-flex align-items-center gap-2 mb-1">
                <span className="flow-supervisor-icon rounded-circle d-inline-flex align-items-center justify-content-center">
                  <LuEye size={13} />
                </span>
                <span className="flow-supervisor-tag text-uppercase fw-medium">
                  CHIEF OF STAFF
                </span>
                <span className="flow-supervisor-text text-white fw-medium">
                  watches every step
                </span>
              </div>
              <p className="flow-supervisor-note mb-0">
                Pauses or reroutes a prospect when something looks off
              </p>
            </div>

            <div className="row g-2">
              <div className="col-12 col-sm-6">
                <FlowNode eyebrow="PROSPECT" title="Enters Sami" icon={<LuUser size={15} />} />
              </div>
              <div className="col-12 col-sm-6">
                <FlowNode eyebrow="DAY 1" title="Cold email" icon={<LuMail size={15} />} />
              </div>
            </div>

            <div className="d-flex justify-content-center my-1">
              <span className="flow-mobile-coach-pill rounded-pill d-inline-flex align-items-center gap-2 px-3 py-2 text-uppercase text-white fw-medium">
                <LuCompass size={15} />
                <span>COACH DECIDES</span>
              </span>
            </div>

            <div className="flow-path-label text-uppercase">PATH 1 · EMAIL FIRST</div>
            <div className="row g-2">
              <div className="col-12 col-md-4">
                <FlowNode eyebrow="DAY 3" title="Follow-up email" icon={<LuMail size={15} />} />
              </div>
              <div className="col-12 col-md-4">
                <FlowNode eyebrow="DAY 5" title="Connection request" icon={<LuUserPlus size={15} />} />
              </div>
              <div className="col-12 col-md-4">
                <FlowNode eyebrow="DAY 8" title="LinkedIn message" icon={<LuMessageSquare size={15} />} />
              </div>
            </div>

            <div className="flow-path-label text-uppercase">PATH 2 · LINKEDIN FIRST</div>
            <div className="row g-2">
              <div className="col-12 col-md-4">
                <FlowNode eyebrow="DAY 3" title="LinkedIn InMail" icon={<LuSend size={15} />} variant="dark" />
              </div>
              <div className="col-12 col-md-4">
                <FlowNode eyebrow="DAY 6" title="Comment on a post" icon={<LuMessageSquare size={15} />} variant="dark" />
              </div>
              <div className="col-12 col-md-4">
                <FlowNode eyebrow="DAY 9" title="Endorse a skill" icon={<LuThumbsUp size={15} />} variant="dark" />
              </div>
            </div>

            <FlowNode eyebrow="REPLY" title="Meeting" icon={<LuCheck size={15} />} variant="pink" />
          </div>

          <div className="flow-footnote text-uppercase mt-3">
            ILLUSTRATIVE CADENCE. DAYS AND STEPS ARE SET PER CAMPAIGN.
          </div>
        </div>

        {/* Bottom 2-Column Showcase Cards */}
        <div className="row g-4 pt-2">
          {/* Left: Warm-up comes first */}
          <div className="col-12 col-lg-6 d-flex flex-column">
            <h3 className="cold-sub-title fw-medium text-white mb-2">
              Warm-up comes first
            </h3>
            <p className="cold-sub-desc fw-normal mb-4">
              Every new domain and mailbox is authenticated, then warmed up
              gradually before a single cold email goes out. That is what keeps
              your emails out of spam.
            </p>

            <div className="cold-panel bg-white rounded-4 p-4 mt-auto">
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <span className="cold-panel-title fw-medium">
                  Emails per mailbox per day
                </span>
                <div className="d-flex align-items-center gap-2">
                  {["SPF", "DKIM", "DMARC"].map((auth) => (
                    <span
                      key={auth}
                      className="cold-auth-badge rounded-2 px-2 py-1 d-inline-flex align-items-center gap-1 fw-medium"
                    >
                      <LuCheck size={11} />
                      <span>{auth}</span>
                    </span>
                  ))}
                </div>
              </div>

              <svg
                className="w-100 h-auto d-block"
                viewBox="0 0 480 155"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Warm-up ramp chart"
              >
                <defs>
                  <linearGradient id="warmupArea" x1="0" y1="30" x2="0" y2="140" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1E34C8" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#1E34C8" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                {/* Horizontal grid lines */}
                <line x1="8" y1="22" x2="472" y2="22" stroke="#EEF0F6" strokeWidth="1" />
                <line x1="8" y1="60" x2="472" y2="60" stroke="#EEF0F6" strokeWidth="1" />
                <line x1="8" y1="98" x2="472" y2="98" stroke="#EEF0F6" strokeWidth="1" />
                <line x1="8" y1="136" x2="472" y2="136" stroke="#E2E6F0" strokeWidth="1" />

                {/* Area fill & ramp curve */}
                <path
                  d="M 16 128 C 120 125 220 96 310 56 C 350 38 395 36 468 35 V 136 H 16 Z"
                  fill="url(#warmupArea)"
                />
                <path
                  d="M 16 128 C 120 125 220 96 310 56 C 350 38 395 36 468 35"
                  stroke="#1E34C8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* First cold email vertical marker */}
                <line
                  x1="310"
                  y1="14"
                  x2="310"
                  y2="136"
                  stroke="#E0105A"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <circle cx="310" cy="56" r="7" fill="#E0105A" fillOpacity="0.18" />
                <circle cx="310" cy="56" r="3.8" fill="#E0105A" />
              </svg>

              <div className="d-flex justify-content-between align-items-center mt-2 pt-1 cold-chart-axis text-uppercase">
                <span>DAY 1</span>
                <span>WARM-UP</span>
                <span className="axis-highlight">FIRST COLD EMAIL</span>
                <span>FULL SENDING</span>
              </div>
            </div>
          </div>

          {/* Right: Every reply read and sorted */}
          <div className="col-12 col-lg-6 d-flex flex-column">
            <h3 className="cold-sub-title fw-medium text-white mb-2">
              Every reply read and sorted
            </h3>
            <p className="cold-sub-desc fw-normal mb-4">
              The sequence stops the moment someone answers. Each reply is
              sorted, the next step is set, and every opt-out is honoured.
            </p>

            <div className="cold-panel bg-white rounded-4 p-4 mt-auto">
              <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
                <span className="cold-inbox-heading fw-semibold">Replies</span>
                <span className="cold-inbox-meta text-uppercase">
                  4 TODAY · ILLUSTRATIVE
                </span>
              </div>

              <div className="d-flex flex-column">
                {REPLY_ITEMS.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`d-flex align-items-center justify-content-between gap-3 py-2 ${idx < REPLY_ITEMS.length - 1 ? "border-bottom" : ""
                      }`}
                  >
                    <div className="d-flex align-items-center gap-3 overflow-hidden">
                      <span
                        className={`reply-avatar rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0 fw-semibold ${item.avatarTone}`}
                      >
                        {item.initials}
                      </span>
                      <div className="overflow-hidden">
                        <div className="d-flex flex-wrap align-items-center gap-2">
                          <span className="reply-role fw-semibold text-truncate">
                            {item.role}
                          </span>
                          <span
                            className={`reply-status-badge rounded-2 px-2 py-0 fw-medium text-uppercase ${item.statusTone}`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="reply-quote mb-0 text-truncate">
                          {item.quote}
                        </p>
                        <div className="reply-action fw-medium d-sm-none mt-1">
                          {item.action}
                        </div>
                      </div>
                    </div>

                    <div className="text-end flex-shrink-0 d-none d-sm-block">
                      <div className="reply-time">{item.time}</div>
                      <div className="reply-action fw-medium">{item.action}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
