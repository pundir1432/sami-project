import Navbar from "./sections/navbar/Navbar";
import Hero from "./sections/hero/Hero";
import StatsBar from "./sections/stats-bar/StatsBar";
import TheGrind from "./sections/the-grind/TheGrind";
import OutboundPipeline from "./sections/outbound-pipeline/OutboundPipeline";
import SamiDesk from "./sections/sami-desk/SamiDesk";
import ControlBusywork from "./sections/control-busywork/ControlBusywork";
import AutonomousBanner from "./sections/autonomous-banner/AutonomousBanner";
import OldWayVsSami from "./sections/old-way-vs-sami/OldWayVsSami";
import Testimonials from "./sections/testimonials/Testimonials";
import Packages from "./sections/packages/Packages";
import Faq from "./sections/faq/Faq";
import FreeSample from "./sections/free-sample/FreeSample";

export default function Home() {
  return (
    <div className="min-vh-100">
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <TheGrind />
        <OutboundPipeline />
        <SamiDesk />
        <ControlBusywork />
        <AutonomousBanner />
        <OldWayVsSami />
        <Testimonials />
        <Packages />
        <Faq />
        <FreeSample />
      </main>
    </div>
  );
}
