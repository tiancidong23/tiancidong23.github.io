import { useAnimatedCounter } from "@/hooks/useScrollReveal";
import ParticleField from "./ParticleField";
import { ArrowDown } from "lucide-react";
import portraitImg from "@/assets/portrait.png";

const stats = [
  { value: 6000, suffix: "+", label: "Leads Generated" },
  { value: 22, prefix: "$", suffix: "M+", label: "Pipeline Created" },
  { value: 340, suffix: "%", label: "Growth in MQLs" },
  { value: 4.2, suffix: "x", label: "ROAS Achieved", isDecimal: true },
];

function StatCounter({
  value,
  prefix,
  suffix,
  label,
  isDecimal,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  isDecimal?: boolean;
}) {
  const { count, ref } = useAnimatedCounter(isDecimal ? value * 10 : value, 2000);
  const display = isDecimal ? (count / 10).toFixed(1) : count.toLocaleString();
  return (
    <div className="text-center">
      <span
        ref={ref}
        className="block text-3xl md:text-5xl font-bold font-display text-gradient-primary glow-text-primary"
      >
        {prefix}
        {display}
        {suffix}
      </span>
      <span className="text-sm md:text-base text-muted-foreground mt-2 block">{label}</span>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
      style={{ minHeight: "60vh" }}
    >
      <ParticleField />
      <div className="absolute inset-0 gradient-mesh" />

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Portrait */}
        <div className="mb-8 animate-fade-in opacity-0" style={{ animationDelay: "0.1s" }}>
          <div className="relative inline-block group">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-primary/40 to-accent/30 blur-md group-hover:blur-lg transition-all duration-500" />
            <img
              src={portraitImg}
              alt="Tianci Dong"
              width={512}
              height={640}
              className="relative w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-2 border-primary/30 group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Name */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold font-display leading-tight mb-3 animate-fade-up opacity-0"
          style={{ animationDelay: "0.3s" }}
        >
          <span className="text-gradient-primary">Tianci Dong</span>
        </h1>

        {/* Title */}
        <p
          className="text-lg md:text-xl text-muted-foreground tracking-wide mb-4 animate-fade-up opacity-0"
          style={{ animationDelay: "0.5s" }}
        >
          Growth Marketing Leader · B2B Demand Generation
        </p>

        {/* Tagline */}
        <p
          className="text-base md:text-lg text-foreground/70 max-w-2xl mx-auto mb-12 animate-fade-up opacity-0 italic"
          style={{ animationDelay: "0.7s" }}
        >
          "Turning storytelling into measurable revenue through data and AI"
        </p>

        <a
          href="#story"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg glow-primary hover:scale-105 transition-transform duration-300 animate-fade-up opacity-0"
          style={{ animationDelay: "0.9s" }}
        >
          Start the Journey
          <ArrowDown className="w-5 h-5 animate-float" />
        </a>
      </div>

      <div
        className="relative z-10 mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 animate-fade-up opacity-0"
        style={{ animationDelay: "1.2s" }}
      >
        {stats.map((s) => (
          <StatCounter key={s.label} {...s} />
        ))}
      </div>
    </section>
  );
}
