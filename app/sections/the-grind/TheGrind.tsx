import "./page.css";

interface GrindStat {
  id: string;
  value: string;
  title: string;
  source: string;
}

const GRIND_STATS: GrindStat[] = [
  {
    id: "time",
    value: "70%",
    title: "of a rep's time goes to work that isn't selling",
    source: "Salesforce State of Sales, 2024.",
  },
  {
    id: "tools",
    value: "10 tools",
    title: "in the average sales stack",
    source: "Each bought and run separately. Salesforce.",
  },
  {
    id: "cost",
    value: "$110K+",
    title: "a year for one US SDR seat",
    source: "Fully loaded, with about three months of ramp.",
  },
  {
    id: "tenure",
    value: "14 mo",
    title: "before the average SDR moves on",
    source: "Then you hire, train and ramp again.",
  },
];

const GRIND_STEPS: { text: string; toneClass: string }[] = [
  { text: "Building lists.", toneClass: "grind-step-1" },
  { text: "Cleaning data.", toneClass: "grind-step-2" },
  { text: "Writing and sending.", toneClass: "grind-step-3" },
  { text: "Chasing replies.", toneClass: "grind-step-4" },
];

export default function TheGrind() {
  return (
    <section
      id="the-grind"
      className="the-grind-section bg-white py-5 px-2 px-md-3"
      aria-label="The outbound grind"
    >
      <div className="container the-grind-container py-4">
        <div className="row align-items-center g-4 g-lg-5">
          {/* Left Column */}
          <div className="col-12 col-lg-6">
            <div className="the-grind-eyebrow font-monospace fw-semibold text-uppercase mb-3">
              / THE GRIND
            </div>

            <h2 className="the-grind-title fw-semibold mb-3">
              Your salespeople spend most of the week{" "}
              <span className="the-grind-accent">not selling.</span>
            </h2>

            <p className="the-grind-desc mb-4 pb-1">
              Outbound is mostly preparation. Someone has to build the list,
              clean the data, write, send, chase and sort the inbox. Today that
              someone is your sales team.
            </p>

            <div className="d-flex flex-column gap-1">
              {GRIND_STEPS.map((step) => (
                <div
                  key={step.text}
                  className={`the-grind-step fw-semibold ${step.toneClass}`}
                >
                  {step.text}
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 2x2 Stat Cards */}
          <div className="col-12 col-lg-6">
            <div className="row g-3">
              {GRIND_STATS.map((stat) => (
                <div key={stat.id} className="col-12 col-sm-6">
                  <div className="the-grind-card h-100 rounded-4 p-4 d-flex flex-column justify-content-between">
                    <div>
                      <h3 className="the-grind-stat-value fw-semibold mb-2">
                        {stat.value}
                      </h3>
                      <div className="the-grind-stat-title fw-semibold mb-2">
                        {stat.title}
                      </div>
                    </div>
                    <p className="the-grind-stat-source mb-0">{stat.source}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
