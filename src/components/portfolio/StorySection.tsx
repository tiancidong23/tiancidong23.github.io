import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Film, TrendingUp, Brain } from "lucide-react";

const chapters = [
  {
    icon: Film,
    era: "The Origin",
    title: "Film & Storytelling",
    description: "Started in film production and media — learning the craft of narrative, emotional resonance, and audience engagement that would later transform B2B marketing.",
    side: "creative" as const,
  },
  {
    icon: TrendingUp,
    era: "The Pivot",
    title: "Demand Generation & Growth",
    description: "Translated storytelling instincts into full-funnel B2B marketing — building campaigns that generate thousands of leads, nurture pipelines, and drive measurable revenue.",
    side: "data" as const,
  },
  {
    icon: Brain,
    era: "The Evolution",
    title: "AI-Driven Growth",
    description: "Now at the frontier — leveraging AI, predictive analytics, and intelligent automation to scale demand generation beyond what traditional playbooks can achieve.",
    side: "creative" as const,
  },
];

function Chapter({ chapter, index }: { chapter: typeof chapters[0]; index: number }) {
  const { ref, isVisible } = useScrollReveal(0.2);
  const Icon = chapter.icon;

  return (
    <div ref={ref} className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
      <div className={`flex-1 ${index % 2 === 1 ? "md:order-2" : ""}`}>
        <span className="text-primary text-xs tracking-[0.25em] uppercase">{chapter.era}</span>
        <h3 className="text-3xl md:text-4xl font-bold font-display mt-2 mb-4">{chapter.title}</h3>
        <p className="text-muted-foreground text-lg leading-relaxed">{chapter.description}</p>
      </div>
      <div className={`flex-shrink-0 w-24 h-24 rounded-2xl ${chapter.side === "creative" ? "glow-accent bg-accent/10" : "glow-primary bg-primary/10"} flex items-center justify-center ${index % 2 === 1 ? "md:order-1" : ""}`}>
        <Icon className={`w-10 h-10 ${chapter.side === "creative" ? "text-accent" : "text-primary"}`} />
      </div>
    </div>
  );
}

export default function StorySection() {
  return (
    <section id="story" className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader label="Awareness Stage" title="The Journey" />
        <div className="space-y-24 mt-20 relative">
          
          {chapters.map((ch, i) => (
            <Chapter key={ch.title} chapter={ch} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({ label, title }: { label: string; title: string }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div ref={ref} className={`text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <span className="text-primary text-xs tracking-[0.3em] uppercase">{label}</span>
      <h2 className="text-4xl md:text-5xl font-bold font-display mt-3">{title}</h2>
    </div>
  );
}
