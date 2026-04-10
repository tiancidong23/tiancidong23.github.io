import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Mail, Linkedin, ArrowUpRight } from "lucide-react";

export default function ContactSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section className="relative py-32 px-6">
      <div ref={ref} className={`max-w-2xl mx-auto text-center transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <span className="text-primary text-xs tracking-[0.3em] uppercase">Let's Connect</span>
        <h2 className="text-4xl md:text-5xl font-bold font-display mt-3 mb-6">
          Ready to Build <span className="text-gradient-primary">Pipeline</span>?
        </h2>
        <p className="text-muted-foreground text-lg mb-10">
          Whether you're scaling demand gen, building a growth team, or exploring AI-driven marketing — I'd love to talk.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:tiancidong23@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold glow-primary hover:scale-105 transition-transform duration-300"
          >
            <Mail className="w-5 h-5" />
            Get in Touch
          </a>
          <a
            href="https://www.linkedin.com/in/tiancidong/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-border text-foreground font-semibold hover:border-primary/50 hover:glow-primary transition-all duration-300"
          >
            <Linkedin className="w-5 h-5" />
            LinkedIn
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="mt-24 text-center text-xs text-muted-foreground">
        <p>Designed as an experience, not a resume.</p>
      </div>
    </section>
  );
}
