import NavBar from "@/components/portfolio/NavBar";
import HeroSection from "@/components/portfolio/HeroSection";
import ClientLogosSection from "@/components/portfolio/ClientLogosSection";
import StorySection from "@/components/portfolio/StorySection";
import FunnelSection from "@/components/portfolio/FunnelSection";
import PortfolioSection from "@/components/portfolio/PortfolioSection";
import DashboardSection from "@/components/portfolio/DashboardSection";
import AISection from "@/components/portfolio/AISection";
import VideoShowcaseSection from "@/components/portfolio/VideoShowcaseSection";
import InTheFieldSection from "@/components/portfolio/InTheFieldSection";
import ShuimuCaseStudySection from "@/components/portfolio/ShuimuCaseStudySection";
import PodcastSection from "@/components/portfolio/PodcastSection";
import MissionSection from "@/components/portfolio/MissionSection";
import ContactSection from "@/components/portfolio/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <HeroSection />
      <ClientLogosSection />

      {/* Unifying headline */}
      <div className="text-center py-16 px-6">
        <p className="text-2xl md:text-3xl font-display font-bold max-w-3xl mx-auto leading-relaxed">
          I build growth systems trusted by global brands — powered by{" "}
          <span className="text-gradient-primary">storytelling</span>,{" "}
          <span className="text-gradient-mixed">data</span>, and{" "}
          <span className="text-gradient-primary">AI</span>.
        </p>
      </div>

      <div id="story"><StorySection /></div>
      <div id="funnel"><FunnelSection /></div>
      <div id="work"><PortfolioSection /></div>
      <div id="data"><DashboardSection /></div>
      <AISection />
      <div id="videos"><VideoShowcaseSection /></div>
      <ShuimuCaseStudySection />
      <PodcastSection />
      <InTheFieldSection />
      <MissionSection />
      <div id="contact"><ContactSection /></div>
    </div>
  );
};

export default Index;
