import Navbar from "./sections/navbar/Navbar";
import Hero from "./sections/hero/Hero";
import StatsBar from "./sections/stats-bar/StatsBar";
import TheGrind from "./sections/the-grind/TheGrind";
import OutboundPipeline from "./sections/outbound-pipeline/OutboundPipeline";

export default function Home() {
  return (
    <div className="min-vh-100">
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <TheGrind />
        <OutboundPipeline />
      </main>
    </div>
  );
}
