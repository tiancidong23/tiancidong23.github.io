import { useScrollReveal, useAnimatedCounter } from "@/hooks/useScrollReveal";
import { SectionHeader } from "./StorySection";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const funnelData = [
  { stage: "Visitors", value: 50000 },
  { stage: "Leads", value: 6000 },
  { stage: "MQLs", value: 3200 },
  { stage: "SQLs", value: 1400 },
  { stage: "Opps", value: 580 },
  { stage: "Closed", value: 210 },
];

const monthlyData = [
  { month: "Jan", pipeline: 1.2, leads: 380 },
  { month: "Feb", pipeline: 1.5, leads: 420 },
  { month: "Mar", pipeline: 1.8, leads: 510 },
  { month: "Apr", pipeline: 2.1, leads: 480 },
  { month: "May", pipeline: 2.6, leads: 560 },
  { month: "Jun", pipeline: 3.1, leads: 620 },
  { month: "Jul", pipeline: 2.8, leads: 580 },
  { month: "Aug", pipeline: 3.4, leads: 650 },
  { month: "Sep", pipeline: 3.8, leads: 710 },
  { month: "Oct", pipeline: 4.2, leads: 780 },
  { month: "Nov", pipeline: 4.5, leads: 820 },
  { month: "Dec", pipeline: 5.1, leads: 890 },
];

const kpis = [
  { label: "CAC", value: 142, prefix: "$" },
  { label: "ROAS", value: 42, suffix: "x", divide: 10 },
  { label: "MQL→SQL", value: 28, suffix: "%" },
  { label: "Win Rate", value: 36, suffix: "%" },
];

function KPI({ label, value, prefix, suffix, divide }: typeof kpis[0]) {
  const { count, ref } = useAnimatedCounter(value);
  const display = divide ? (count / divide).toFixed(1) : count;
  return (
    <div className="p-4 rounded-xl glass text-center">
      <span ref={ref} className="text-2xl md:text-3xl font-bold font-display text-gradient-primary">{prefix}{display}{suffix}</span>
      <span className="block text-xs text-muted-foreground mt-1 uppercase tracking-wider">{label}</span>
    </div>
  );
}

const customTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-lg p-3 text-sm">
      <p className="font-medium mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ color: p.color }}>{p.name}: {p.value}{p.dataKey === "pipeline" ? "M" : ""}</p>
      ))}
    </div>
  );
};

export default function DashboardSection() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Data & Impact" title="The Numbers" />

        <div ref={ref} className={`mt-20 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {kpis.map((k) => <KPI key={k.label} {...k} />)}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl glass">
              <h3 className="text-sm text-muted-foreground uppercase tracking-wider mb-4">Pipeline Growth ($M)</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="pipelineGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(187 85% 53%)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="hsl(187 85% 53%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <Tooltip content={customTooltip} />
                  <Area type="monotone" dataKey="pipeline" name="Pipeline" stroke="hsl(187 85% 53%)" fill="url(#pipelineGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="p-6 rounded-2xl glass">
              <h3 className="text-sm text-muted-foreground uppercase tracking-wider mb-4">Funnel Conversion</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={funnelData} layout="vertical">
                  <defs>
                    <linearGradient id="barGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="hsl(187 85% 53%)" />
                      <stop offset="100%" stopColor="hsl(36 95% 60%)" />
                    </linearGradient>
                  </defs>
                  <XAxis type="number" tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="stage" type="category" tick={{ fill: "hsl(215 20% 55%)", fontSize: 12 }} axisLine={false} tickLine={false} width={60} />
                  <Tooltip content={customTooltip} />
                  <Bar dataKey="value" name="Volume" fill="url(#barGrad)" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
