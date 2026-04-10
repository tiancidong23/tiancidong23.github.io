import { useScrollReveal } from "@/hooks/useScrollReveal";

const clients = [
  { name: "Qualcomm Snapdragon" },
  { name: "Ogilvy" },
  { name: "Li-Ning" },
  { name: "American Express" },
  { name: "MINI" },
  { name: "Shuimu Biosciences" },
  { name: "Hill Research" },
];

export default function ClientLogosSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section className="relative py-4 px-6">
      <div ref={ref} className={`max-w-5xl mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <p className="text-center text-xs tracking-[0.3em] uppercase text-muted-foreground mb-10">
          Trusted by Global Brands
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16">
          {clients.map((client) => (
            <div
              key={client.name}
              className="group flex items-center justify-center px-6 py-4 rounded-xl transition-all duration-300 hover:bg-primary/5"
            >
              <span className="text-lg md:text-xl font-display font-semibold text-muted-foreground/50 group-hover:text-primary/80 group-hover:glow-text-primary transition-all duration-300 group-hover:scale-105 whitespace-nowrap">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
