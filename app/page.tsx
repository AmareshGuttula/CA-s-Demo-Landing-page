import Hero from "@/components/sections/Hero";
import FeaturedGrid from "@/components/sections/FeaturedGrid";
import Services from "@/components/sections/Services";
import StrategicBusiness from "@/components/sections/StrategicBusiness";
import IndustryExperience from "@/components/sections/IndustryExperience";
import Insights from "@/components/sections/Insights";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <div className="w-full h-[1px] bg-border-soft" />
      <FeaturedGrid />
      <div className="w-full h-[1px] bg-border-soft" />
      <Services />
      <StrategicBusiness />
      <div className="w-full h-[1px] bg-border-soft" />
      <IndustryExperience />
      <div className="w-full h-[1px] bg-border-soft" />
      <Insights />
      <div className="w-full h-[1px] bg-border-soft" />
      <Contact />
    </div>
  );
}
