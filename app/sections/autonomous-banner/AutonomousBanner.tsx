import "./page.css";

export default function AutonomousBanner() {
  return (
    <section className="autonomous-banner-section" id="autonomous-banner">
      <div className="autonomous-banner-container">
        <h2 className="autonomous-banner-title">
          Not fully autonomous,
          <br className="autonomous-banner-mobile-br" />{" "}
          <span className="autonomous-banner-accent">by design.</span>
        </h2>
        <p className="autonomous-banner-subtitle">
          AI does the research and the volume. A person makes the judgment calls
          on live conversations: your rep on Engine, our operator on Managed.
        </p>
      </div>
    </section>
  );
}
