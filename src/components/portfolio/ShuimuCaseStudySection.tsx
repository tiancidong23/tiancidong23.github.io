import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionHeader } from "./StorySection";
import {
  ExternalLink, Layers, Sparkles, Navigation, Film,
  Lightbulb, Target, TrendingUp, Users, Zap, Quote,
  Eye, Brain, Compass, Rocket,
} from "lucide-react";
import shuimuScreenshot from "@/assets/shuimu-hero-screenshot.png";

/* ─── Data ─── */
const challenges = [
  { icon: Brain, text: "Cryo-EM, molecular structures, and AI drug discovery are inherently abstract and difficult to visualize" },
  { icon: Users, text: "Scientific depth often alienates non-specialist audiences and investors" },
  { icon: Compass, text: "Traditional biotech websites default to dense, text-heavy explanations" },
];

const approaches = [
  { icon: Navigation, label: "Interactive Navigation", desc: "Non-linear exploration that lets users discover at their own pace" },
  { icon: Film, label: "Motion Design", desc: "Cinematic transitions that guide attention and build narrative tension" },
  { icon: Layers, label: "Layered Storytelling", desc: "Progressive disclosure from high-level vision to deep-dive science" },
  { icon: Eye, label: "Visual Narratives", desc: "Abstract science translated into intuitive, spatial experiences" },
];

const features = [
  { icon: Sparkles, text: "Non-linear storytelling experience" },
  { icon: Film, text: "Cinematic transitions and motion design" },
  { icon: Lightbulb, text: "Interactive exploration of scientific concepts" },
  { icon: Target, text: "Product storytelling integrated into user journey" },
];

const impacts = [
  { icon: TrendingUp, text: "Elevated brand perception within global biotech and AI audiences" },
  { icon: Users, text: "Simplified complex scientific concepts for broader accessibility" },
  { icon: Zap, text: "Differentiated the company from traditional biotech competitors" },
  { icon: Rocket, text: "Positioned the platform as a future-facing innovation leader" },
];

/* ─── Hero Visual ─── */
function HeroVisual() {
  const { ref, isVisible } = useScrollReveal(0.05);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={ref}
      className={`relative mb-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
    >
      {/* Browser frame */}
      <div
        className="group relative rounded-2xl overflow-hidden border border-border/50 bg-card shadow-[0_0_80px_-20px_hsl(var(--primary)/0.12)] transition-all duration-700 hover:shadow-[0_0_120px_-20px_hsl(var(--primary)/0.25)] hover:border-primary/30"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 px-5 py-3 bg-secondary/50 border-b border-border/30">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-destructive/60" />
            <span className="w-3 h-3 rounded-full bg-accent/60" />
            <span className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <span className="text-xs text-muted-foreground ml-3 font-mono">future.shuimubio.com</span>
        </div>

        {/* Screenshot */}
        <div className="relative aspect-[16/9] overflow-hidden">
          <img
            src={shuimuScreenshot}
            alt="Shuimu BioSciences interactive website"
            loading="lazy"
            width={1920}
            height={1080}
            className={`w-full h-full object-cover object-top transition-transform duration-[2s] ease-out ${isHovered ? "scale-105" : "scale-100"}`}
          />
          <div className={`absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent transition-opacity duration-700 ${isHovered ? "opacity-100" : "opacity-60"}`} />

          {/* CTA overlay */}
          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${isHovered ? "opacity-100" : "opacity-0"}`}>
            <a
              href="https://future.shuimubio.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-base shadow-[0_0_40px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_60px_hsl(var(--primary)/0.6)] hover:scale-105 transition-all duration-500"
            >
              Explore the Experience
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Always-visible CTA for mobile */}
      <div className="flex justify-center mt-6 md:hidden">
        <a
          href="https://future.shuimubio.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm"
        >
          Explore the Experience
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
}

/* ─── Sub Header ─── */
function SubHead({ label, title }: { label: string; title: string }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div ref={ref} className={`mb-10 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <span className="text-primary text-xs tracking-[0.25em] uppercase">{label}</span>
      <h3 className="text-2xl md:text-3xl font-bold font-display mt-2">{title}</h3>
    </div>
  );
}

/* ─── Icon Card Grid ─── */
function IconGrid({ items, columns = 2 }: { items: { icon: any; text: string }[]; columns?: number }) {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 ${columns === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2"} gap-4 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
    >
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <div
            key={i}
            className="group glass rounded-xl p-6 flex items-start gap-4 hover:glow-primary transition-all duration-500"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
              <Icon className="w-5 h-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed pt-2">{item.text}</p>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Approach Cards ─── */
function ApproachGrid() {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
    >
      {approaches.map((a, i) => {
        const Icon = a.icon;
        return (
          <div
            key={i}
            className="group glass rounded-xl p-6 text-center hover:glow-primary transition-all duration-500 cursor-default"
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
              <Icon className="w-7 h-7 text-primary" />
            </div>
            <h4 className="font-display font-bold text-foreground text-sm mb-2">{a.label}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">{a.desc}</p>
          </div>
        );
      })}
    </div>
  );
}

/* ─── Key Insight Quote ─── */
function KeyInsight() {
  const { ref, isVisible } = useScrollReveal(0.2);
  return (
    <div
      ref={ref}
      className={`relative rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-accent/5 p-10 md:p-16 text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"}`}
    >
      <Quote className="w-10 h-10 text-primary/30 mx-auto mb-6" />
      <p className="text-2xl md:text-3xl font-display font-bold text-foreground leading-relaxed">
        Most biotech websites <span className="text-muted-foreground">explain</span>.{" "}
        <br className="hidden md:block" />
        This one lets users <span className="text-gradient-primary">experience</span>.
      </p>
      <div className="w-16 h-px bg-primary/40 mx-auto mt-8" />
    </div>
  );
}

/* ─── Main Section ─── */
export default function ShuimuCaseStudySection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Flagship Case Study" title="From Complexity to Experience" />
        <p className="text-center text-muted-foreground mt-4 mb-16 max-w-2xl mx-auto text-lg leading-relaxed">
          Reimagining how AI-driven biotech is communicated through interactive storytelling
        </p>

        {/* Hero */}
        <HeroVisual />

        {/* Project Overview */}
        <div className="mb-24">
          <SubHead label="Project Overview" title="Redefining Biotech Communication" />
          <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
            Led the creation of a future-facing interactive website for Shuimu BioSciences, transforming complex cryo-EM and AI-driven drug discovery into an intuitive, narrative-driven digital experience.
          </p>
        </div>

        {/* The Challenge */}
        <div className="mb-24">
          <SubHead label="The Challenge" title="Bridging Science and Understanding" />
          <IconGrid items={challenges} />
        </div>

        {/* The Approach */}
        <div className="mb-24">
          <SubHead label="The Approach" title="Immersive Storytelling Architecture" />
          <ApproachGrid />
        </div>
      </div>
    </section>
  );
}
