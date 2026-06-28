import Hero from "../components/hero/Hero";
import AICommandCenter from "../components/dashboard/AICommandCenter";
import TechnologyStrip from "../components/sections/TechnologyStrip";
import FeaturedSolutions from "../components/sections/FeaturedSolutions";
import BusinessOutcomes from "../components/sections/BusinessOutcomes";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <AICommandCenter />
      <TechnologyStrip />
      <FeaturedSolutions />
      <BusinessOutcomes />
      <Footer />
    </>
  );
}
