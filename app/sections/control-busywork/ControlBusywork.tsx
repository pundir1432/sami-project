import { FiCheckSquare, FiEye, FiSliders, FiZap } from "react-icons/fi";
import "./page.css";

const CONTROL_CARDS = [
  {
    icon: FiCheckSquare,
    title: "You approve the first messages",
    description:
      "Nothing goes out under your name until you have seen the first batch.",
  },
  {
    icon: FiSliders,
    title: "You set the limits",
    description:
      "Daily sending caps for each email inbox and LinkedIn account, agreed before launch.",
  },
  {
    icon: FiEye,
    title: "You see every send",
    description:
      "Every message and reply is logged in Sami Desk, with a weekly report on top.",
  },
  {
    icon: FiZap,
    title: "You start in days",
    description: "Campaigns usually go live 7 to 10 days after kickoff.",
  },
];

export default function ControlBusywork() {
  return (
    <section className="control-busywork-section" id="control-busywork">
      <div className="control-busywork-container">
        <div className="control-busywork-header">
          <div className="control-busywork-eyebrow">
            / AN EASY YES FOR YOUR HEAD OF SALES
          </div>
          <h2 className="control-busywork-title">
            Control{" "}
            <span className="control-busywork-title-accent">
              without the
              <br className="control-busywork-mobile-br" />{" "}
              busywork.
            </span>
          </h2>
        </div>

        <div className="control-busywork-grid">
          {CONTROL_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article key={card.title} className="control-busywork-card">
                <div className="control-busywork-icon" aria-hidden="true">
                  <Icon size={18} />
                </div>
                <div className="control-busywork-card-body">
                  <h3 className="control-busywork-card-title">{card.title}</h3>
                  <p className="control-busywork-card-desc">{card.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
