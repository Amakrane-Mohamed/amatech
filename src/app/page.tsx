import { PlannerFeature } from "./apps/2027-yearly-planner/feature";
import { VisionFeature } from "./apps/vision-board-2027/feature";
import { DropFeature } from "./apps/drop-jigsaw-solitaire/feature";
import { JigsawFeature } from "./apps/christmas-jigsaw/feature";
import { HeroVideoSection } from "@/components/hero/hero-video-section";
import { SiteNavbar } from "@/components/layout/site-navbar";

export default function Home() {
  return (
    <main className="relative">
      <SiteNavbar />
      <HeroVideoSection />
      <section id="apps" className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-28">
        <h2 className="pb-8 text-[clamp(42px,6vw,84px)] leading-none tracking-[-0.06em]">Our apps<span className="text-[#cffe25]">.</span></h2>
        <JigsawFeature />
        <div className="mt-8"><DropFeature /></div>
        <div className="mt-8"><VisionFeature /></div>
        <PlannerFeature />
      </section>
    </main>
  );
}
