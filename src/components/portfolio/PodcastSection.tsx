import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionHeader } from "./StorySection";
import { Mic, ExternalLink, MessageSquare, Globe, Award, Users, Quote } from "lucide-react";
import podcastScreenshot from "@/assets/podcast-screenshot.png";

const contributions = [
  { icon: Mic, text: "Built a content platform for industry voices and expert perspectives" },
  { icon: Globe, text: "Connected technical innovation with real-world conversations" },
  { icon: Award, text: "Strengthened brand authority through thought leadership" },
  { icon: MessageSquare, text: "Extended marketing beyond campaigns into ongoing dialogue" },
];

export default function PodcastSection() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal(0.05);
  const { ref: contribRef, isVisible: contribVisible } = useScrollReveal(0.1);
  const { ref: quoteRef, isVisible: quoteVisible } = useScrollReveal(0.2);

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="Strategic Platform" title="Voice & Thought Leadership" />
        <p className="text-center text-muted-foreground mt-4 mb-20 max-w-2xl mx-auto text-lg leading-relaxed">
          Building industry conversations at the intersection of AI, biotech, and innovation
        </p>

        {/* Hero Podcast Block */}
        <div
          ref={heroRef}
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-24 transition-all duration-1000 ${heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
        >
          {/* Screenshot */}
          <a
            href="https://www.hillresearch.ai/podcast"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-2xl overflow-hidden border border-border/50 bg-card hover:border-primary/30 hover:shadow-[0_0_60px_-15px_hsl(var(--primary)/0.2)] transition-all duration-700"
          >
            <img
              src={podcastScreenshot}
              alt="AI on the Hill podcast"
              loading="lazy"
              width={800}
              height={500}
              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>

          {/* Text */}
          <div>
            <span className="text-primary text-xs tracking-[0.25em] uppercase">Podcast</span>
            <h3 className="text-3xl md:text-4xl font-bold font-display mt-2 mb-6">AI on the Hill</h3>
            <p className="text-muted-foreground text-base leading-relaxed mb-8">
              Led the production of <em>"AI on the Hill,"</em> building a thought leadership platform that connects leaders across AI, biotech, and clinical research — translating complex innovation into accessible industry dialogue.
            </p>
            <a
              href="https://www.hillresearch.ai/podcast"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 hover:shadow-[0_0_30px_hsl(var(--primary)/0.3)] transition-all duration-500"
            >
              <Mic className="w-4 h-4" />
              Listen to the Podcast
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Key Contributions */}
        <div className="mb-24">
          <div
            ref={contribRef}
            className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-all duration-1000 ${contribVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          >
            {contributions.map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={i}
                  className="flex items-start gap-4 p-5 rounded-xl border border-border/30 bg-card/50 hover:border-primary/20 transition-all duration-500"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed pt-2">{c.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Highlight Quote */}
        <div
          ref={quoteRef}
          className={`text-center transition-all duration-1000 ${quoteVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <Quote className="w-8 h-8 text-primary/25 mx-auto mb-4" />
          <p className="text-xl md:text-2xl font-display font-bold text-foreground leading-relaxed max-w-2xl mx-auto">
            Beyond campaigns — building{" "}
            <span className="text-gradient-primary">conversations</span>{" "}
            that shape the industry.
          </p>
        </div>
      </div>
    </section>
  );
}
