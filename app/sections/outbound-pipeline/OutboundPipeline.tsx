import Image from "next/image";
import "./page.css";

interface PipelineStage {
  id: string;
  side: "left" | "right";
  tone: "blue" | "pink";
  badge: string;
  title: string;
  description: string;
  includes: string;
  topPercent: number;
  dotPercent: number;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "stage-01",
    side: "left",
    tone: "blue",
    badge: "1,760 PROSPECTS",
    title: "01 Build the list",
    description: "Every company and decision-maker that fits who you sell to.",
    includes: "your ideal customer, market size, company list, decision-makers.",
    topPercent: 18.87,
    dotPercent: 27.66,
  },
  {
    id: "stage-02",
    side: "right",
    tone: "blue",
    badge: "SAMI · AUTOMATED",
    title: "02 Enrich and verify",
    description:
      "LinkedIn, email and phone found and checked before anything sends.",
    includes: "LinkedIn profile, work email, phone, a verification pass.",
    topPercent: 32.53,
    dotPercent: 70.0,
  },
  {
    id: "stage-03",
    side: "left",
    tone: "blue",
    badge: "SAMI · AUTOMATED",
    title: "03 Write and check",
    description: "A message for each prospect, reviewed before it goes out.",
    includes: "Coach picks the angle, Writer drafts, Checker reviews.",
    topPercent: 44.62,
    dotPercent: 31.21,
  },
  {
    id: "stage-04",
    side: "right",
    tone: "blue",
    badge: "SAMI · AUTOMATED",
    title: "04 Outreach",
    description:
      "Cold email and LinkedIn, on schedule, in the prospect's time zone.",
    includes: "warmed-up mailboxes, daily limits, time-zone slots.",
    topPercent: 55.16,
    dotPercent: 66.94,
  },
  {
    id: "stage-05",
    side: "left",
    tone: "blue",
    badge: "SAMI · AUTOMATED",
    title: "05 Follow up",
    description: "Up to four touches. Stops the moment someone replies.",
    includes: "email and LinkedIn follow-ups, spaced over days.",
    topPercent: 65.65,
    dotPercent: 32.26,
  },
  {
    id: "stage-06",
    side: "right",
    tone: "blue",
    badge: "SAMI · AUTOMATED",
    title: "06 Sort the replies",
    description:
      "Interested, not now, wrong person or opt-out. Each handled the right way.",
    includes: "reply reading, out-of-office dates, opt-outs honoured.",
    topPercent: 75.05,
    dotPercent: 65.16,
  },
  {
    id: "stage-07",
    side: "left",
    tone: "pink",
    badge: "77 WORKABLE LEADS",
    title: "07 Talk to engaged prospects",
    description:
      "People who replied and want to talk, with the full history attached.",
    includes: "full history, a drafted reply, a prompt to act.",
    topPercent: 85.27,
    dotPercent: 39.52,
  },
  {
    id: "stage-08",
    side: "right",
    tone: "pink",
    badge: "YOUR TEAM",
    title: "08 Meet and close",
    description: "The part only you can do.",
    includes: "the meeting, the proposal, the close.",
    topPercent: 92.9,
    dotPercent: 58.63,
  },
];

function HowToReadCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`outbound-legend-card bg-white border rounded-4 p-3 p-xl-4 ${className}`}
    >
      <h3 className="outbound-legend-title fw-medium mb-2">
        How to read this
      </h3>
      <p className="outbound-legend-desc fw-normal mb-3">
        Each layer is one stage of the outbound job. Layers shrink as prospects
        drop out, until only the engaged ones reach a person.
      </p>
      <div className="d-flex flex-column gap-2">
        <div className="d-flex align-items-center gap-2">
          <span
            className="outbound-legend-swatch swatch-blue rounded-1 flex-shrink-0"
            aria-hidden="true"
          />
          <span className="outbound-legend-item fw-semibold">
            Blue: Sami does it, automated
          </span>
        </div>
        <div className="d-flex align-items-center gap-2">
          <span
            className="outbound-legend-swatch swatch-pink rounded-1 flex-shrink-0"
            aria-hidden="true"
          />
          <span className="outbound-legend-item fw-semibold">
            Pink: your team does it
          </span>
        </div>
      </div>
    </div>
  );
}

export default function OutboundPipeline() {
  return (
    <section
      id="what-sami-does"
      className="outbound-pipeline-section py-5 px-3 px-lg-4"
      aria-label="What Sami takes off your plate"
    >
      <div className="outbound-pipeline-container mx-auto">
        {/* Top Side Header */}
        <div className="row align-items-start g-3 g-lg-4 mb-4 mb-lg-5">
          <div className="col-12 col-lg-5">
            <div className="outbound-eyebrow fw-semibold text-uppercase pt-lg-2">
              / WHAT SAMI TAKES OFF YOUR PLATE
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <h2 className="outbound-title fw-semibold mb-3">
              Sami runs the whole outbound job.{" "}
              <span className="outbound-title-accent">
                You get the replies worth your time.
              </span>
            </h2>
            <p className="outbound-subtitle fw-normal mb-0">
              Six stages run without your team. Only engaged prospects come
              through to a person.
            </p>
          </div>
        </div>

        {/* Desktop Interactive Funnel Stage (Exact Figma Layout) */}
        <div className="outbound-stage position-relative mx-auto rounded-4 overflow-hidden d-none d-lg-block">
          {/* Center Preserved Funnel Illustration */}
          <Image
            src="/assets/funnel-center.png"
            alt="Sami eight-stage outbound funnel illustration"
            width={1024}
            height={1536}
            className="w-100 h-auto d-block"
          />

          {/* Top-Right Legend Card */}
          <HowToReadCard className="outbound-legend-desktop position-absolute" />

          {/* Pink Divider Callout */}
          <div className="outbound-engaged-callout position-absolute text-end text-uppercase fw-medium">
            ONLY ENGAGED PROSPECTS
            <br />
            GO FURTHER
          </div>

          {/* 8 Stage Callouts + Exact Connector Lines & Dots */}
          {PIPELINE_STAGES.map((stage) => {
            const isLeft = stage.side === "left";
            const isPink = stage.tone === "pink";
            const lineLeft = isLeft ? 27.26 : stage.dotPercent;
            const lineWidth = isLeft
              ? stage.dotPercent - 27.26
              : 72.74 - stage.dotPercent;

            return (
              <div key={stage.id}>
                {/* Connector Line */}
                <span
                  className={`outbound-connector-line position-absolute ${isPink ? "connector-pink" : "connector-blue"
                    }`}
                  style={{
                    top: `${stage.topPercent}%`,
                    left: `${lineLeft}%`,
                    width: `${lineWidth}%`,
                  }}
                  aria-hidden="true"
                />

                {/* Connector Dot */}
                <span
                  className={`outbound-connector-dot position-absolute rounded-circle translate-middle ${isPink ? "connector-pink" : "connector-blue"
                    }`}
                  style={{
                    top: `${stage.topPercent}%`,
                    left: `${stage.dotPercent}%`,
                  }}
                  aria-hidden="true"
                />

                {/* Stage Text Content */}
                <div
                  className={`outbound-stage-copy position-absolute ${isLeft
                    ? "outbound-copy-left text-end"
                    : "outbound-copy-right text-start"
                    }`}
                  style={{ top: `${stage.topPercent}%` }}
                >
                  <span
                    className={`outbound-stage-pill d-inline-block text-white fw-medium text-uppercase mb-2 ${isPink ? "pill-pink" : "pill-blue"
                      }`}
                  >
                    {stage.badge}
                  </span>
                  <h3 className="outbound-stage-heading fw-medium mb-1">
                    {stage.title}
                  </h3>
                  <p className="outbound-stage-desc fw-normal mb-1">
                    {stage.description}
                  </p>
                  <p className="outbound-stage-includes fw-normal mb-0">
                    <strong className="fw-semibold">Includes:</strong>{" "}
                    {stage.includes}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Stacked View */}
        <div className="d-lg-none">
          <HowToReadCard className="mb-4" />

          <div className="outbound-mobile-artwork mx-auto rounded-4 overflow-hidden mb-4">
            <Image
              src="/assets/funnel-center.png"
              alt="Sami eight-stage outbound funnel illustration"
              width={1024}
              height={1536}
              className="img-fluid w-100 h-auto d-block"
            />
          </div>

          <div className="row g-3">
            {PIPELINE_STAGES.map((stage) => {
              const isPink = stage.tone === "pink";
              return (
                <div key={stage.id} className="col-12 col-sm-6">
                  <div className="bg-white border rounded-4 p-3 h-100">
                    <span
                      className={`outbound-stage-pill d-inline-block text-white fw-medium text-uppercase mb-2 ${isPink ? "pill-pink" : "pill-blue"
                        }`}
                    >
                      {stage.badge}
                    </span>
                    <h3 className="outbound-stage-heading fw-medium mb-1">
                      {stage.title}
                    </h3>
                    <p className="outbound-stage-desc fw-normal mb-1">
                      {stage.description}
                    </p>
                    <p className="outbound-stage-includes fw-normal mb-0">
                      <strong className="fw-semibold">Includes:</strong>{" "}
                      {stage.includes}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Summary Pill */}
        <div className="d-flex justify-content-center mt-4 mt-lg-5">
          <div className="outbound-bottom-pill bg-white rounded-pill px-4 py-2 text-center fw-medium text-uppercase">
            <span className="bottom-pill-dark">SAMI RUNS THE OUTBOUND.</span>{" "}
            <span className="bottom-pill-pink">YOU TAKE THE MEETINGS.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
