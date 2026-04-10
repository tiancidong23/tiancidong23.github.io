import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionHeader } from "./StorySection";
import teamCollab from "@/assets/team-collab.jpg";
import teamPresentation from "@/assets/team-presentation.jpg";
import teamCreative from "@/assets/team-creative.jpg";

const moments = [
  { src: teamCollab, caption: "Ogilvy Beijing team" },
  { src: teamPresentation, caption: "Campaign collaboration" },
  { src: teamCreative, caption: "Late-night creative sprint" },
];

export default function TeamSection() {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="Behind the Scenes" title="Human Moments" />
        <p className="text-center text-muted-foreground mt-4 mb-16 max-w-2xl mx-auto">
          Great marketing is built by great people. Here are some moments from the journey.
        </p>

        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          {moments.map((m, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-xl aspect-[4/3]"
            >
              <img
                src={m.src}
                alt={m.caption}
                loading="lazy"
                width={640}
                height={512}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                <span className="text-sm text-foreground font-medium">{m.caption}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
