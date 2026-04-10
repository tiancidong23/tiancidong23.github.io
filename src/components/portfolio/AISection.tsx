import { useState, useCallback, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionHeader } from "./StorySection";
import {
  Sparkles, RotateCcw, TrendingUp, Users, Target, DollarSign,
  Zap, Search, Video, FileText, MousePointer, Building2, Mail,
  ArrowDown, GripVertical, Info
} from "lucide-react";

/* ── strategy items ── */
const strategies = [
  { id: "linkedin", label: "LinkedIn Ads", icon: Zap, insight: "LinkedIn Ads works best for precise B2B targeting with 2–5× higher conversion than other social platforms.", color: "primary" },
  { id: "google", label: "Google Search", icon: Search, insight: "Google Search captures high-intent buyers actively looking for solutions — the highest-quality inbound channel.", color: "primary" },
  { id: "webinars", label: "Webinars", icon: Video, insight: "Webinars improve mid-funnel engagement and qualification, driving 20–40% attendee-to-MQL rates.", color: "accent" },
  { id: "content", label: "Content Marketing", icon: FileText, insight: "Content Marketing builds compounding organic traffic and positions you as a thought leader over time.", color: "primary" },
  { id: "lpo", label: "Landing Page Optimization", icon: MousePointer, insight: "CRO on landing pages can lift conversion rates 30–50% without increasing ad spend.", color: "accent" },
  { id: "abm", label: "ABM Campaigns", icon: Building2, insight: "Account-Based Marketing delivers 208% more revenue for companies that align sales and marketing.", color: "accent" },
  { id: "email", label: "Email Nurturing", icon: Mail, insight: "Email nurture sequences keep your brand top-of-mind and re-engage prospects who aren't ready to buy.", color: "primary" },
];

type Stage = "awareness" | "consideration" | "conversion" | "revenue";

const stagesMeta: { id: Stage; label: string; icon: typeof Users; color: string }[] = [
  { id: "awareness", label: "Awareness", icon: Users, color: "primary" },
  { id: "consideration", label: "Consideration", icon: Target, color: "primary" },
  { id: "conversion", label: "Conversion", icon: TrendingUp, color: "accent" },
  { id: "revenue", label: "Revenue", icon: DollarSign, color: "accent" },
];

/* ── scoring engine ── */
function computeResults(funnel: Record<Stage, string[]>) {
  const total = Object.values(funnel).flat().length;
  if (total === 0) return null;

  const awareness = funnel.awareness.length;
  const consideration = funnel.consideration.length;
  const conversion = funnel.conversion.length;
  const revenue = funnel.revenue.length;

  const baseMQL = 800;
  const mql = Math.round(baseMQL + awareness * 620 + consideration * 280 + conversion * 120 + revenue * 60);
  const convRate = Math.min(12 + consideration * 6 + conversion * 8 + awareness * 2, 52);
  const pipeline = Math.round((mql * convRate / 100) * 28000);
  const roas = +(1.8 + total * 0.6).toFixed(1);

  return { mql, convRate, pipeline, roas };
}

/* ── animated counter ── */
function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const frameRef = useRef<number>();

  useState(() => {
    // reset on mount
  });

  // Simple animation via effect
  const prevRef = useRef(0);
  if (prevRef.current !== value) {
    const from = prevRef.current;
    const to = value;
    prevRef.current = value;
    let start: number | null = null;
    const duration = 600;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (progress < 1) frameRef.current = requestAnimationFrame(step);
    };
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(step);
  }

  const formatted = display >= 1000000
    ? `${(display / 1000000).toFixed(1)}M`
    : display >= 1000
    ? `${(display / 1000).toFixed(display >= 10000 ? 0 : 1)}K`
    : display.toString();

  return <span>{prefix}{formatted}{suffix}</span>;
}

/* ── insight tooltip ── */
function InsightTooltip({ text, visible }: { text: string; visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full z-50 w-64 p-3 rounded-xl glass text-xs text-muted-foreground animate-fade-up pointer-events-none">
      <Info className="w-3 h-3 inline mr-1 text-primary" />
      {text}
    </div>
  );
}

/* ── main component ── */
export default function AISection() {
  const [funnel, setFunnel] = useState<Record<Stage, string[]>>({
    awareness: [], consideration: [], conversion: [], revenue: [],
  });
  const [dragItem, setDragItem] = useState<string | null>(null);
  const [hoverStage, setHoverStage] = useState<Stage | null>(null);
  const [lastDropped, setLastDropped] = useState<string | null>(null);
  const { ref: sectionRef, isVisible } = useScrollReveal(0.05);

  const allPlaced = Object.values(funnel).flat();
  const available = strategies.filter((s) => !allPlaced.includes(s.id));
  const results = computeResults(funnel);

  const handleDragStart = (id: string) => setDragItem(id);
  const handleDragEnd = () => { setDragItem(null); setHoverStage(null); };

  const handleDrop = useCallback((stage: Stage) => {
    if (!dragItem) return;
    setFunnel((prev) => {
      if (prev[stage].includes(dragItem)) return prev;
      return { ...prev, [stage]: [...prev[stage], dragItem] };
    });
    setLastDropped(dragItem);
    setTimeout(() => setLastDropped(null), 3000);
    setDragItem(null);
    setHoverStage(null);
  }, [dragItem]);

  // Mobile tap-to-select
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const handleTapItem = (id: string) => setSelectedItem(selectedItem === id ? null : id);
  const handleTapStage = (stage: Stage) => {
    if (!selectedItem) return;
    setFunnel((prev) => {
      if (prev[stage].includes(selectedItem)) return prev;
      return { ...prev, [stage]: [...prev[stage], selectedItem] };
    });
    setLastDropped(selectedItem);
    setTimeout(() => setLastDropped(null), 3000);
    setSelectedItem(null);
  };

  const removeFromFunnel = (stage: Stage, id: string) => {
    setFunnel((prev) => ({ ...prev, [stage]: prev[stage].filter((x) => x !== id) }));
  };

  const reset = () => {
    setFunnel({ awareness: [], consideration: [], conversion: [], revenue: [] });
    setSelectedItem(null);
    setLastDropped(null);
  };

  const droppedStrategy = lastDropped ? strategies.find((s) => s.id === lastDropped) : null;

  return (
    <section ref={sectionRef} className="relative py-32 px-6">
      <div className={`max-w-6xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
        <SectionHeader label="Interactive Demo" title="Build a Funnel" />

        <p className="text-center text-muted-foreground mt-4 mb-2 text-sm italic">
          Build a funnel the way I do
        </p>
        <p className="text-center text-muted-foreground/60 text-xs mb-12">
          Drag strategies into funnel stages • See live results update
        </p>

        <div className="grid lg:grid-cols-[280px_1fr_260px] gap-8">
          {/* ── Strategy Palette ── */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Strategy Blocks</h3>
            <div className="space-y-2">
              {strategies.map((s) => {
                const Icon = s.icon;
                const placed = allPlaced.includes(s.id);
                const isSelected = selectedItem === s.id;
                return (
                  <div
                    key={s.id}
                    draggable={!placed}
                    onDragStart={() => !placed && handleDragStart(s.id)}
                    onDragEnd={handleDragEnd}
                    onClick={() => !placed && handleTapItem(s.id)}
                    className={`group flex items-center gap-3 p-3 rounded-xl border transition-all duration-300 cursor-grab active:cursor-grabbing select-none
                      ${placed
                        ? "opacity-30 cursor-default border-border/30 bg-secondary/20"
                        : isSelected
                        ? "border-primary bg-primary/10 glow-primary"
                        : s.color === "primary"
                        ? "border-border hover:border-primary/50 hover:bg-primary/5 bg-card"
                        : "border-border hover:border-accent/50 hover:bg-accent/5 bg-card"
                      }`}
                  >
                    <GripVertical className="w-4 h-4 text-muted-foreground/40" />
                    <Icon className={`w-4 h-4 ${s.color === "primary" ? "text-primary" : "text-accent"}`} />
                    <span className="text-sm font-medium">{s.label}</span>
                  </div>
                );
              })}
            </div>
            {available.length === 0 && (
              <p className="text-xs text-muted-foreground/50 mt-3 text-center">All strategies placed!</p>
            )}
          </div>

          {/* ── Funnel Stages ── */}
          <div className="space-y-3 relative">
            {stagesMeta.map((stage, idx) => {
              const Icon = stage.icon;
              const items = funnel[stage.id];
              const isHovered = hoverStage === stage.id;
              const isPrimary = stage.color === "primary";
              const widthPercent = [100, 82, 64, 48][idx];

              return (
                <div key={stage.id} className="flex flex-col items-center">
                  <div
                    onDragOver={(e) => { e.preventDefault(); setHoverStage(stage.id); }}
                    onDragLeave={() => setHoverStage(null)}
                    onDrop={(e) => { e.preventDefault(); handleDrop(stage.id); }}
                    onClick={() => handleTapStage(stage.id)}
                    style={{ width: `${widthPercent}%` }}
                    className={`relative p-4 rounded-xl border-2 border-dashed transition-all duration-300 min-h-[72px]
                      ${isHovered
                        ? isPrimary
                          ? "border-primary bg-primary/10 glow-primary scale-[1.02]"
                          : "border-accent bg-accent/10 glow-accent scale-[1.02]"
                        : items.length > 0
                        ? isPrimary
                          ? "border-primary/30 bg-primary/5"
                          : "border-accent/30 bg-accent/5"
                        : "border-border/40 bg-card/50"
                      } ${selectedItem ? "cursor-pointer" : ""}`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className={`w-4 h-4 ${isPrimary ? "text-primary" : "text-accent"}`} />
                      <span className="text-sm font-bold font-display">{stage.label}</span>
                    </div>

                    {items.length === 0 ? (
                      <p className="text-xs text-muted-foreground/40">
                        {selectedItem ? "Tap to place here" : "Drop strategies here"}
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-1.5">
                        {items.map((id) => {
                          const s = strategies.find((x) => x.id === id)!;
                          const SIcon = s.icon;
                          return (
                            <div
                              key={id}
                              className={`relative flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium animate-scale-in cursor-pointer transition-all hover:scale-105
                                ${isPrimary ? "bg-primary/15 text-primary" : "bg-accent/15 text-accent"}`}
                              onClick={(e) => { e.stopPropagation(); removeFromFunnel(stage.id, id); }}
                              title="Click to remove"
                            >
                              <SIcon className="w-3 h-3" />
                              {s.label}
                              <InsightTooltip text={s.insight} visible={lastDropped === id} />
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {idx < stagesMeta.length - 1 && (
                    <div className="my-1 flex flex-col items-center">
                      <ArrowDown className={`w-4 h-4 transition-colors duration-300 ${items.length > 0 ? (isPrimary ? "text-primary" : "text-accent") : "text-muted-foreground/20"}`} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* ── Results Panel ── */}
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Live Results</h3>

            {!results ? (
              <div className="glass rounded-2xl p-6 text-center">
                <Sparkles className="w-8 h-8 text-muted-foreground/30 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground/50">Add strategies to see projected results</p>
              </div>
            ) : (
              <div className="glass rounded-2xl p-5 space-y-5">
                {[
                  { label: "Est. MQLs", value: results.mql, prefix: "", suffix: "" },
                  { label: "MQL→SQL Rate", value: results.convRate, prefix: "", suffix: "%" },
                  { label: "Pipeline Value", value: results.pipeline, prefix: "$", suffix: "" },
                  { label: "ROAS", value: Math.round(results.roas * 10), prefix: "", suffix: "×" },
                ].map((metric) => (
                  <div key={metric.label}>
                    <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
                    <p className="text-2xl font-bold font-display text-foreground">
                      {metric.label === "ROAS" ? (
                        <span>{(metric.value / 10).toFixed(1)}×</span>
                      ) : (
                        <AnimatedNumber value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
                      )}
                    </p>
                  </div>
                ))}

                {droppedStrategy && (
                  <div className="mt-4 p-3 rounded-xl bg-primary/5 border border-primary/20 animate-fade-up">
                    <p className="text-xs text-primary flex items-start gap-1.5">
                      <Info className="w-3 h-3 mt-0.5 shrink-0" />
                      {droppedStrategy.insight}
                    </p>
                  </div>
                )}
              </div>
            )}

            <button
              onClick={reset}
              className="mt-4 w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-border hover:border-primary/30 text-sm text-muted-foreground hover:text-foreground transition-all duration-300"
            >
              <RotateCcw className="w-4 h-4" />
              Reset Funnel
            </button>

            <p className="mt-6 text-xs text-muted-foreground/40 text-center italic">
              "This is how I typically structure high-performing B2B funnels"
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
