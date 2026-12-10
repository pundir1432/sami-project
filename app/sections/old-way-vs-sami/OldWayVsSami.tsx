import { FiCheck } from "react-icons/fi";
import {
  LuCalendar,
  LuCoins,
  LuGlobe,
  LuHourglass,
  LuLogOut,
  LuPhone,
  LuSend,
} from "react-icons/lu";
import "./page.css";

interface ComparisonRow {
  label: string;
  sdrValue: string;
  sdrSub: string;
  samiValue: string;
  samiSub: string;
  samiChecked: boolean;
  icon: typeof LuCoins;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    label: "COST A MONTH",
    sdrValue: "$9,200 to $14,400",
    sdrSub: "$110K to $173K a year, fully loaded",
    samiValue: "$1,200",
    samiSub: "2,000 worked leads a month. Managed $1,380",
    samiChecked: true,
    icon: LuCoins,
  },
  {
    label: "TIME TO FIRST ENGAGED PROSPECTS",
    sdrValue: "About 3 months",
    sdrSub: "To hire, ramp and start getting replies",
    samiValue: "In the first month",
    samiSub: "After setup and mailbox warm-up",
    samiChecked: true,
    icon: LuHourglass,
  },
  {
    label: "OUTREACH A MONTH",
    sdrValue: "About 2,400 touches",
    sdrSub: "112 activities a day",
    samiValue: "About 8,000 touches",
    samiSub: "2,000 prospects, about four touches each",
    samiChecked: true,
    icon: LuSend,
  },
  {
    label: "HOURS COVERED",
    sdrValue: "One time zone",
    sdrSub: "Working hours only",
    samiValue: "Every prospect’s time zone",
    samiSub: "Every weekday",
    samiChecked: true,
    icon: LuGlobe,
  },
  {
    label: "HOW YOU PAY",
    sdrValue: "A fixed salary",
    sdrSub: "Paid whether or not meetings come",
    samiValue: "Per lead worked",
    samiSub: "$0.60 a lead. No seats, no salary",
    samiChecked: true,
    icon: LuCalendar,
  },
  {
    label: "WHEN SOMEONE LEAVES",
    sdrValue: "The knowledge leaves too",
    sdrSub: "Median tenure is under two years",
    samiValue: "Playbook and history stay",
    samiSub: "Nothing to re-hire or retrain",
    samiChecked: true,
    icon: LuLogOut,
  },
  {
    label: "LIVE CALLS AND RELATIONSHIPS",
    sdrValue: "A person wins here",
    sdrSub: "Voice, judgment and trust",
    samiValue: "Hands over to a person",
    samiSub: "Every engaged prospect goes to your rep or our operator",
    samiChecked: false,
    icon: LuPhone,
  },
];

export default function OldWayVsSami() {
  return (
    <section className="old-way-vs-sami-section" id="sami-vs-hiring">
      <div className="vs-container">
        <div className="vs-header">
          <div className="vs-eyebrow">/ SAMI VS HIRING</div>
          <h2 className="vs-title">
            The outreach of a sales team{" "}
            <span className="vs-title-accent">
              for
              <br className="vs-desktop-br" />{" "}
              less than one hire.
            </span>
          </h2>
        </div>

        <div className="vs-stage">
          <div className="vs-glow-left" aria-hidden="true" />
          <div className="vs-glow-right-pink" aria-hidden="true" />
          <div className="vs-glow-right-blue" aria-hidden="true" />

          <div className="vs-grid">
            {/* Left Card: One In-House SDR */}
            <div className="vs-col-wrap">
              <div className="vs-col-header is-right">
                <span className="vs-col-header-main">ONE IN-HOUSE SDR</span>
                <span className="vs-col-header-sub">US benchmark</span>
              </div>
              <div className="vs-card is-left">
                {COMPARISON_ROWS.map((row) => (
                  <div key={row.label} className="vs-row">
                    <div className="vs-row-label">{row.label}</div>
                    <div className="vs-row-value">{row.sdrValue}</div>
                    <div className="vs-row-sub">{row.sdrSub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Icon Rail */}
            <div className="vs-icon-rail-wrap" aria-hidden="true">
              <div className="vs-icon-rail-spacer" />
              <div className="vs-icon-rail">
                {COMPARISON_ROWS.map((row) => {
                  const Icon = row.icon;
                  return (
                    <div key={row.label} className="vs-rail-item">
                      <Icon size={15} />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Card: Sami */}
            <div className="vs-col-wrap">
              <div className="vs-col-header">
                <span className="vs-col-header-main">SAMI</span>
                <span className="vs-col-header-sub">
                  Scale plan, 2,000 leads a month
                </span>
              </div>
              <div className="vs-card is-right">
                {COMPARISON_ROWS.map((row) => (
                  <div key={row.label} className="vs-row">
                    <div className="vs-row-label">
                      <span>{row.label}</span>
                      {row.samiChecked ? (
                        <span className="vs-check-badge" aria-hidden="true">
                          <FiCheck size={9} strokeWidth={3} />
                        </span>
                      ) : null}
                    </div>
                    <div className="vs-row-value">{row.samiValue}</div>
                    <div className="vs-row-sub">{row.samiSub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Side-by-Side Comparison View */}
          <div className="vs-mobile-view">
            <div className="vs-mobile-headers">
              <div className="vs-mobile-col-head">
                <div className="vs-mobile-col-title">IN-HOUSE SDR</div>
                <div className="vs-mobile-col-sub">US benchmark</div>
              </div>
              <div className="vs-mobile-col-divider" aria-hidden="true" />
              <div className="vs-mobile-col-head">
                <div className="vs-mobile-col-title is-sami">SAMI</div>
                <div className="vs-mobile-col-sub">Scale plan, 2,000 leads</div>
              </div>
            </div>

            {COMPARISON_ROWS.map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label} className="vs-mobile-card">
                  <div className="vs-mobile-card-label">
                    <Icon size={12} aria-hidden="true" />
                    <span>{row.label}</span>
                  </div>
                  <div className="vs-mobile-card-cols">
                    <div className="vs-mobile-cell">
                      <div className="vs-mobile-val">{row.sdrValue}</div>
                      <div className="vs-mobile-sub">{row.sdrSub}</div>
                    </div>
                    <div className="vs-mobile-cell is-sami">
                      <div className="vs-mobile-val is-sami">
                        <span>{row.samiValue}</span>
                        {row.samiChecked ? (
                          <span className="vs-check-badge" aria-hidden="true">
                            <FiCheck size={8} strokeWidth={3} />
                          </span>
                        ) : null}
                      </div>
                      <div className="vs-mobile-sub">{row.samiSub}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
