import Image from "next/image";
import "./page.css";

export default function OutboundPipeline() {
  return (
    <section
      id="what-sami-does"
      className="outbound-pipeline-section py-5 px-2 px-md-3"
      aria-label="What Sami takes off your plate"
    >
      <div className="container outbound-pipeline-container py-3 py-lg-4">
        {/* Top Side Header */}
        <div className="row align-items-start g-3 g-lg-4 mb-4 mb-lg-5">
          <div className="col-12 col-lg-5">
            <div className="outbound-eyebrow font-monospace fw-semibold text-uppercase pt-lg-2">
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
            <p className="outbound-subtitle mb-0">
              Six stages run without your team. Only engaged prospects come
              through to a person.
            </p>
          </div>
        </div>

        {/* Bottom Side Funnel Artwork */}
        <div className="outbound-artwork-wrap rounded-4 overflow-hidden">
          <Image
            src="/assets/Funnel artwork with labels.svg"
            alt="Sami six-stage automated outbound funnel"
            width={1240}
            height={1860}
            className="img-fluid w-100 h-auto d-block"
          />
        </div>
      </div>
    </section>
  );
}
