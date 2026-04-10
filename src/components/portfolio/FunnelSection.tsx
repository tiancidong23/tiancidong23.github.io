import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionHeader } from "./StorySection";
import { Eye, Users, Target, DollarSign, ChevronDown } from "lucide-react";

const stages = [
  {
    icon: Eye,
    name: "Awareness",
    color: "primary",
    width: "100%",
    strategy: "Multi-channel content marketing, paid social, SEO, and thought leadership campaigns to capture top-of-funnel attention at scale.",
    tools: ["LinkedIn Ads", "Google Ads", "SEO/Content", "Webinars", "ABM"],
    results: ["6,000+ MQLs generated annually", "340% increase in organic traffic", "45% lower CPL vs industry average"],
  },
  {
    icon: Users,
    name: "Consideration",
    color: "primary",
    width: "75%",
    strategy: "Lead nurturing sequences, personalized content journeys, and retargeting to move prospects from awareness to active evaluation.",
    tools: ["HubSpot", "Marketo", "Drift", "6sense", "Qualified"],
    results: ["62% email open rates", "3.2x engagement increase", "28% MQL→SQL conversion"],
  },
  {
    icon: Target,
    name: "Conversion",
    color: "accent",
    width: "50%",
    strategy: "Sales-marketing alignment, demo optimization, intent-based scoring, and personalized outreach to close high-value deals.",
    tools: ["Salesforce", "Gong", "Outreach", "Chili Piper"],
    results: ["42% SQL→Opportunity rate", "18% reduction in sales cycle", "$85K average deal size"],
  },
  {
    icon: DollarSign,
    name: "Revenue",
    color: "accent",
    width: "30%",
    strategy: "Customer expansion, upsell programs, and advocacy campaigns that turn customers into the most powerful growth channel.",
    tools: ["Gainsight", "Pendo", "G2", "Customer Stories"],
    results: ["$22M+ pipeline influenced", "4.2x ROAS", "130% net revenue retention"],
  },
];

function FunnelStage({ stage, index }: { stage: typeof stages[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const { ref, isVisible } = useScrollReveal(0.2);
  const Icon = stage.icon;
  const isPrimary = stage.color === "primary";

  return (
    <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: `${index * 150}ms` }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full mx-auto group"
        style={{ maxWidth: stage.width }}
      >
        <div className={`relative flex items-center justify-between p-5 md:p-6 rounded-xl border transition-all duration-300 ${isPrimary ? "border-primary/20 hover:border-primary/50 hover:glow-primary" : "border-accent/20 hover:border-accent/50 hover:glow-accent"} bg-card`}>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${isPrimary ? "bg-primary/10" : "bg-accent/10"}`}>
              <Icon className={`w-6 h-6 ${isPrimary ? "text-primary" : "text-accent"}`} />
            </div>
            <div className="text-left">
              <h3 className="text-xl font-bold font-display">{stage.name}</h3>
            </div>
          </div>
          <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </div>
      </button>

      {open && (
        <div className="mx-auto mt-3 rounded-xl glass animate-fade-up overflow-hidden" style={{ maxWidth: stage.width }}>
          {/* Strategy */}
          <div className="p-6 pb-4">
            <p className="text-muted-foreground text-sm leading-relaxed">{stage.strategy}</p>
          </div>

          {/* Tools */}
          <div className="px-6 pb-4">
            <span className="text-xs text-muted-foreground/60 uppercase tracking-widest mb-2 block">Tools & Platforms</span>
            <div className="flex flex-wrap gap-2">
              {stage.tools.map((t) => (
                <span key={t} className={`text-xs px-3 py-1.5 rounded-full font-medium ${isPrimary ? "bg-primary/10 text-primary border border-primary/20" : "bg-accent/10 text-accent border border-accent/20"}`}>{t}</span>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className={`px-6 py-4 border-t ${isPrimary ? "border-primary/10 bg-primary/5" : "border-accent/10 bg-accent/5"}`}>
            <span className="text-xs text-muted-foreground/60 uppercase tracking-widest mb-3 block">Key Results</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {stage.results.map((r) => (
                <div key={r} className="flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isPrimary ? "bg-primary" : "bg-accent"}`} />
                  <span className="text-sm text-foreground font-medium">{r}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FunnelSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader label="Core Feature" title="The Funnel" />
        <div className="mt-20 space-y-4 flex flex-col items-center">
          {stages.map((s, i) => (
            <div key={s.name} className="w-full flex justify-center">
              <div className="w-full">
                <FunnelStage stage={s} index={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
