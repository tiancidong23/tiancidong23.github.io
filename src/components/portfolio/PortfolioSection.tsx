import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionHeader } from "./StorySection";
import { ArrowRight, X } from "lucide-react";

const cases = [
  {
    title: "Enterprise ABM Campaign",
    tag: "Account-Based Marketing",
    problem: "Low engagement from enterprise target accounts with traditional outbound.",
    strategy: "Launched hyper-personalized ABM program targeting 200 key accounts across 5 verticals with custom content, dynamic landing pages, and orchestrated multi-touch sequences.",
    execution: "Coordinated sales and marketing for synchronized outreach across LinkedIn, email, direct mail, and events. Used 6sense intent data for timing.",
    results: ["$8.2M pipeline from target accounts", "42% account engagement rate", "3.8x ROI on ABM spend", "18 enterprise deals closed in 6 months"],
  },
  {
    title: "Content-Led Demand Engine",
    tag: "Content Strategy",
    problem: "Over-reliance on paid channels with rising CPLs and diminishing returns.",
    strategy: "Built an organic demand engine through pillar content, SEO optimization, gated research reports, and a bi-weekly thought leadership newsletter.",
    execution: "Published 120+ pieces of content, launched 4 research reports, built a newsletter to 15K subscribers. Integrated content scoring with lead nurture.",
    results: ["340% increase in organic MQLs", "45% reduction in blended CPL", "62% email engagement rate", "#1 ranking for 12 target keywords"],
  },
  {
    title: "AI-Powered Lead Scoring",
    tag: "Marketing Intelligence",
    problem: "Sales team overwhelmed with unqualified leads, wasting time on low-intent prospects.",
    strategy: "Implemented AI-driven predictive lead scoring model using behavioral signals, firmographic data, and intent indicators to prioritize high-value prospects.",
    execution: "Integrated 15+ data sources, built ML model with 89% accuracy, automated lead routing, and created real-time dashboards for sales.",
    results: ["28% increase in SQL conversion", "35% faster sales cycle", "2.4x improvement in sales productivity", "89% model accuracy rate"],
  },
];

function CaseCard({ c, index }: { c: typeof cases[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <>
      <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: `${index * 150}ms` }}>
        <button onClick={() => setOpen(true)} className="w-full text-left group p-6 md:p-8 rounded-2xl border border-border hover:border-primary/40 bg-card transition-all duration-300 hover:glow-primary">
          <span className="text-xs text-primary tracking-[0.2em] uppercase">{c.tag}</span>
          <h3 className="text-2xl font-bold font-display mt-2 mb-3 group-hover:text-gradient-primary transition-colors">{c.title}</h3>
          <p className="text-muted-foreground mb-4">{c.problem}</p>
          <span className="inline-flex items-center gap-2 text-primary text-sm font-medium">
            Explore Case Study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
          <div className="relative max-w-2xl w-full max-h-[80vh] overflow-y-auto glass rounded-2xl p-8 animate-fade-up" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
            <span className="text-xs text-primary tracking-[0.2em] uppercase">{c.tag}</span>
            <h3 className="text-3xl font-bold font-display mt-2 mb-6">{c.title}</h3>
            {[
              { label: "Problem", content: c.problem },
              { label: "Strategy", content: c.strategy },
              { label: "Execution", content: c.execution },
            ].map((s) => (
              <div key={s.label} className="mb-6">
                <h4 className="text-sm text-primary tracking-[0.2em] uppercase mb-2">{s.label}</h4>
                <p className="text-muted-foreground leading-relaxed">{s.content}</p>
              </div>
            ))}
            <div>
              <h4 className="text-sm text-accent tracking-[0.2em] uppercase mb-3">Results</h4>
              <div className="grid grid-cols-2 gap-3">
                {c.results.map((r) => (
                  <div key={r} className="p-3 rounded-lg bg-accent/5 border border-accent/20 text-sm font-medium">{r}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function PortfolioSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="Case Studies" title="The Work" />
        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <CaseCard key={c.title} c={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
