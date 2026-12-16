import { Hero } from "@/components/home/Hero";
import { CoreCards } from "@/components/home/CoreCards";
import { StatStrip } from "@/components/home/StatStrip";
import { WorkedWith } from "@/components/home/WorkedWith";
import { WorkCollection } from "@/components/home/WorkCollection";
import { AgenticTools } from "@/components/home/AgenticTools";
import { JourneyTimeline } from "@/components/home/JourneyTimeline";
import { SomePlay } from "@/components/home/SomePlay";

export default function Home() {
  return (
    <>
      <Hero />
      <CoreCards />
      <StatStrip />
      <WorkedWith />
      <WorkCollection />
      <AgenticTools />
      <JourneyTimeline />
      <SomePlay />
    </>
  );
}
