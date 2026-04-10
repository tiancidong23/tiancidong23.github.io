import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Heart } from "lucide-react";

export default function MissionSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-50" />
      <div ref={ref} className={`relative z-10 max-w-3xl mx-auto text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <Heart className="w-10 h-10 text-accent mx-auto mb-6 animate-glow-pulse" />
        <h2 className="text-4xl md:text-5xl font-bold font-display mb-8">
          Marketing Should <span className="text-gradient-mixed">Move People</span>
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
          I believe the best B2B marketing doesn't feel like marketing. It tells stories that resonate, delivers value before asking for anything, and creates experiences that people genuinely want to engage with.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          With roots in film and a deep passion for accessible, inclusive communication — I bring a storyteller's eye to every campaign, every funnel, and every metric. Because behind every MQL is a human being trying to solve a real problem.
        </p>
      </div>
    </section>
  );
}
