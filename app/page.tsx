import Navbar from "./sections/navbar/Navbar";
import Hero from "./sections/hero/Hero";
import StatsBar from "./sections/stats-bar/StatsBar";
import TheGrind from "./sections/the-grind/TheGrind";
import OutboundPipeline from "./sections/outbound-pipeline/OutboundPipeline";
import TheAgents from "./sections/the-agents/TheAgents";
import ColdEmailOutreach from "./sections/cold-email-outreach/ColdEmailOutreach";
import FreeSample from "./sections/free-sample/FreeSample";
import Footer from "./sections/footer/Footer";

export default function Home() {
  return (
    <div className="min-vh-100">
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <TheGrind />
        <OutboundPipeline />
        <ColdEmailOutreach />
        <TheAgents />
        <FreeSample />
      </main>
      <Footer />
    </div>
  );
}
