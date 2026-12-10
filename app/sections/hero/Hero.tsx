import type { ReactNode } from "react";
import {
  LuCalendar,
  LuCircleCheck,
  LuDatabase,
  LuInbox,
  LuMail,
  LuMessageSquare,
  LuMic,
  LuSparkles,
  LuTarget,
  LuUsers,
  LuZap,
} from "react-icons/lu";
import "./page.css";

interface OrbitNode {
  id: string;
  label: string;
  icon: ReactNode;
  toneClass: string;
  positionClass: string;
}

const ORBIT_NODES: OrbitNode[] = [
  { id: "email", label: "EMAIL", icon: <LuMail size={26} />, toneClass: "tone-pink", positionClass: "orbit-pos-email" },
  { id: "lead-gen", label: "LEAD GEN", icon: <LuTarget size={26} />, toneClass: "tone-purple", positionClass: "orbit-pos-lead-gen" },
  { id: "crm", label: "CRM", icon: <LuUsers size={26} />, toneClass: "tone-green", positionClass: "orbit-pos-crm" },
  { id: "verification", label: "VERIFICATION", icon: <LuCircleCheck size={26} />, toneClass: "tone-emerald", positionClass: "orbit-pos-verification" },
  { id: "data", label: "DATA", icon: <LuDatabase size={26} />, toneClass: "tone-blue", positionClass: "orbit-pos-data" },
  { id: "messages", label: "MESSAGES", icon: <LuMessageSquare size={26} />, toneClass: "tone-navy", positionClass: "orbit-pos-messages" },
  { id: "voice-agents", label: "VOICE AGENTS", icon: <LuMic size={26} />, toneClass: "tone-rose", positionClass: "orbit-pos-voice-agents" },
  { id: "ai-models", label: "AI MODELS", icon: <LuSparkles size={26} />, toneClass: "tone-violet", positionClass: "orbit-pos-ai-models" },
  { id: "calendar", label: "CALENDAR", icon: <LuCalendar size={26} />, toneClass: "tone-indigo", positionClass: "orbit-pos-calendar" },
  { id: "automation", label: "AUTOMATION", icon: <LuZap size={26} />, toneClass: "tone-amber", positionClass: "orbit-pos-automation" },
];

const MOBILE_ORBIT_ICONS: { node: OrbitNode; archClass: string }[] = [
  { node: ORBIT_NODES[0], archClass: "mobile-arch-1" }, // EMAIL
  { node: ORBIT_NODES[5], archClass: "mobile-arch-2" }, // MESSAGES
  { node: ORBIT_NODES[6], archClass: "mobile-arch-3" }, // VOICE AGENTS
  { node: ORBIT_NODES[7], archClass: "mobile-arch-4" }, // AI MODELS
  { node: ORBIT_NODES[2], archClass: "mobile-arch-3" }, // CRM
  { node: ORBIT_NODES[4], archClass: "mobile-arch-2" }, // DATA
  { node: ORBIT_NODES[9], archClass: "mobile-arch-1" }, // AUTOMATION
];

interface ActivityCard {
  id: string;
  icon: ReactNode;
  iconBoxClass: string;
  cardClass: string;
  titleBold: string;
  titleRest: string;
  subtitle: string;
}

const ACTIVITY_CARDS: ActivityCard[] = [
  {
    id: "meeting",
    icon: <LuCalendar size={18} />,
    iconBoxClass: "activity-icon-indigo",
    cardClass: "activity-card-front z-3",
    titleBold: "Meeting booked",
    titleRest: " with Head of Operations",
    subtitle: "Thursday, 4:30 pm",
  },
  {
    id: "reply",
    icon: <LuMessageSquare size={18} />,
    iconBoxClass: "activity-icon-green",
    cardClass: "activity-card-mid z-2",
    titleBold: "Reply:",
    titleRest: ' "Yes, send them over."',
    subtitle: "VP Engineering · hot lead",
  },
  {
    id: "sorted",
    icon: <LuInbox size={18} />,
    iconBoxClass: "activity-icon-pink",
    cardClass: "activity-card-back z-1",
    titleBold: "Sami",
    titleRest: " sorted 3 new replies",
    subtitle: "8 min ago · Sami Desk",
  },
];

export default function Hero() {
  return (
    <section
      className="hero-section position-relative overflow-hidden bg-white px-2 px-md-3"
      aria-label="Hero banner"
    >
      {/* Concentric 5-ring orbit backdrop & orbital icon nodes */}
      <div
        className="hero-orbit-stage position-absolute top-0 start-50"
        aria-hidden="true"
      >
        <svg
          className="w-100 h-100 d-none d-lg-block"
          viewBox="0 0 1920 875"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* 5 Concentric Orbit Rings */}
          <circle cx="960" cy="448" r="298" stroke="#EAEDF6" strokeWidth="1" />
          <circle cx="960" cy="448" r="427" stroke="#EAEDF6" strokeWidth="1" />
          <circle cx="960" cy="448" r="590" stroke="#EAEDF6" strokeWidth="1" />
          <circle cx="960" cy="448" r="770" stroke="#ECEFF7" strokeWidth="1" />
          <circle cx="960" cy="448" r="966" stroke="#EEF1F8" strokeWidth="1" />

          {/* 4 Accent Navy Arcs: above CRM, between Messages & Voice Agents, below Lead Gen, below Calendar */}
          <path d="M 570 274 A 427 427 0 0 0 535 403" stroke="#0A12A4" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 1507 227 A 590 590 0 0 1 1537 325" stroke="#0A12A4" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 377 540 A 590 590 0 0 0 425 697" stroke="#0A12A4" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 1692 686 A 770 770 0 0 1 1620 845" stroke="#0A12A4" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        {/* Mobile / Tablet 4 Concentric Rings (3 visible at top with 2nd behind icons, 4 visible at bottom above footnote) */}
        <svg
          className="hero-mobile-orbit-svg w-100 h-100 d-block d-lg-none"
          viewBox="0 0 390 872"
          preserveAspectRatio="xMidYMin meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* 4 Concentric Rings: Top stays anchored (-2, 76, 132 behind icons, 177); Bottom shifts down cleanly with content */}
          <ellipse cx="195" cy="394" rx="220" ry="217" stroke="#E8ECF5" strokeWidth="1" />
          <ellipse cx="195" cy="394" rx="275" ry="262" stroke="#E8ECF5" strokeWidth="1" />
          <ellipse cx="195" cy="394" rx="332" ry="318" stroke="#EAEDF6" strokeWidth="1" />
          <ellipse cx="195" cy="394" rx="390" ry="396" stroke="#ECEFF7" strokeWidth="1" />

          {/* Side Accent Navy Arcs on outer rings (clear of text) */}
          <path d="M 8 270 A 220 217 0 0 0 -10 338" stroke="#0A12A4" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 380 474 A 220 217 0 0 1 350 522" stroke="#0A12A4" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 388 524 A 275 262 0 0 1 358 570" stroke="#0A12A4" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        {ORBIT_NODES.map((node) => (
          <div
            key={node.id}
            className={`position-absolute translate-middle d-none d-lg-flex flex-column align-items-center gap-2 ${node.positionClass}`}
          >
            <div
              className={`hero-orbit-badge rounded-circle bg-white border d-flex align-items-center justify-content-center ${node.toneClass}`}
            >
              {node.icon}
            </div>
            <span className="hero-orbit-label font-monospace fw-semibold text-uppercase text-nowrap">
              {node.label}
            </span>
          </div>
        ))}
      </div>

      {/* Centered Hero Copy & Actions */}
      <div className="container-fluid position-relative z-2 d-flex flex-column align-items-center text-center hero-content-wrap">
        {/* Mobile Compact 7-Icon Arched Strip */}
        <div
          className="hero-mobile-arch d-flex d-lg-none align-items-start justify-content-center gap-2 mb-3"
          aria-hidden="true"
        >
          {MOBILE_ORBIT_ICONS.map(({ node, archClass }) => (
            <div
              key={node.id}
              className={`hero-mobile-badge rounded-circle bg-white border d-flex align-items-center justify-content-center ${node.toneClass} ${archClass}`}
            >
              {node.icon}
            </div>
          ))}
        </div>

        <div className="hero-eyebrow d-inline-flex align-items-center gap-2 mb-3 font-monospace fw-semibold text-uppercase">
          <span className="hero-eyebrow-dot rounded-circle" aria-hidden="true" />
          <span>B2B LEAD GENERATION</span>
        </div>

        <h1 className="hero-title d-flex flex-column align-items-center fw-medium mb-3">
          <span className="hero-title-dark">Your sales,</span>
          <span className="hero-title-blue">supercharged by AI.</span>
        </h1>

        <p className="hero-subtitle fw-normal mb-4 pb-1">
          Sami builds your lists, verifies every contact, sends the cold emails
          and LinkedIn messages, follows up and sorts the replies. You take the
          meetings.
        </p>

        <div className="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 mb-5 pb-2 hero-cta-group">
          <a
            href="#free-sample"
            className="btn hero-btn-primary text-white rounded-3 fw-semibold px-4"
          >
            Get 10 sample leads free
          </a>
          <a
            href="#what-sami-does"
            className="btn hero-btn-secondary bg-white rounded-3 fw-semibold px-4"
          >
            See what Sami does
          </a>
        </div>

        {/* Cascading Notification Stack + 560x180 #0A12A4 Glow */}
        <div className="hero-cards-area position-relative w-100 mx-auto">
          <div
            className="hero-cards-glow rounded-circle position-absolute start-50 translate-middle-x"
            aria-hidden="true"
          />
          <div className="position-relative z-1 d-flex flex-column align-items-center">
            {ACTIVITY_CARDS.map((card) => (
              <div
                key={card.id}
                className={`hero-activity-card w-100 d-flex align-items-center gap-3 text-start border rounded-4 px-3 py-2 ${card.cardClass}`}
              >
                <div
                  className={`hero-activity-icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0 ${card.iconBoxClass}`}
                >
                  {card.icon}
                </div>
                <div className="overflow-hidden flex-grow-1">
                  <div className="hero-activity-title text-truncate">
                    <strong className="fw-semibold">{card.titleBold}</strong>
                    <span>{card.titleRest}</span>
                  </div>
                  <p className="hero-activity-subtitle mb-0">{card.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Bottom Caption */}
        <div className="hero-mobile-footnote d-block d-lg-none font-monospace text-uppercase fw-medium mt-4 pt-2 position-relative z-2">
          ILLUSTRATIVE · 48 HOURS · NO CARD · NO LOCK-IN
        </div>
      </div>
    </section>
  );
}
