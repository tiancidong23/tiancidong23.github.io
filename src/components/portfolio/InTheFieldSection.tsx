import { useState, useEffect, useRef } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionHeader } from "./StorySection";
import { X, MapPin, Calendar, ArrowRight, FileDown } from "lucide-react";

// Images
import heroSpeaking from "@/assets/field-hero-speaking.jpg";
import boothConcept from "@/assets/booth-concept-real.jpg";
import boothSetup from "@/assets/booth-setup-real.jpg";
import boothLive from "@/assets/booth-live-real.jpg";
import campaignAssets from "@/assets/field-campaign-assets.jpg";
import campaignBanner from "@/assets/field-campaign-banner.jpg";
import peopleTeamBooth from "@/assets/people-team-booth.jpg";
import peopleAi4 from "@/assets/people-ai4.jpg";
import peopleLsx from "@/assets/people-lsx.jpg";
import peopleCes from "@/assets/people-ces.jpg";
import peopleChabs from "@/assets/people-chabs.jpg";
import peopleMm from "@/assets/people-mm.jpg";
import peopleMmBooth from "@/assets/people-mm-booth.jpg";
import peopleTshirt from "@/assets/people-tshirt.jpg";
import peopleSponsor from "@/assets/people-sponsor.jpg";
import peopleDiscovery from "@/assets/people-discovery.jpg";
import peopleAacrBooth from "@/assets/people-aacr-booth.jpg";
import coverGrafuture from "@/assets/cover-grafuture.jpg";
import coverProtein from "@/assets/cover-protein.jpg";
import coverCryo from "@/assets/cover-cryo.jpg";
import coverDataCollection from "@/assets/cover-data-collection.jpg";

/* ─── Lightbox ─── */
function Lightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md" onClick={onClose}>
      <button onClick={onClose} className="absolute top-6 right-6 text-foreground/70 hover:text-foreground transition-colors">
        <X className="w-8 h-8" />
      </button>
      <img
        src={src}
        alt={alt}
        className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

/* ─── Clickable Image Card ─── */
function ImageCard({
  src, alt, caption, aspect = "aspect-[4/3]", className = "",
  onOpen,
}: {
  src: string; alt: string; caption: string; aspect?: string; className?: string;
  onOpen: (src: string, alt: string) => void;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-xl cursor-pointer ${aspect} ${className}`}
      onClick={() => onOpen(src, alt)}
    >
      <img
        src={src} alt={alt} loading="lazy" width={800} height={600}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
        <span className="text-sm text-foreground font-medium">{caption}</span>
      </div>
    </div>
  );
}

/* ─── Hero Visual Row with Parallax ─── */
function HeroVisual() {
  const [offset, setOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const factor = (rect.top / window.innerHeight) * 0.15;
      setOffset(factor * 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden rounded-2xl mb-20">
      <img
        src={heroSpeaking} alt="In the field – global conference presence"
        width={1920} height={800}
        className="w-full h-full object-cover transition-transform duration-100"
        style={{ transform: `translateY(${offset}px) scale(1.1)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      <div className="absolute inset-0 flex items-end p-8 md:p-16">
        <p className="text-lg md:text-2xl font-display font-bold max-w-2xl leading-relaxed text-foreground">
          From global conferences to campaign floors —{" "}
          <span className="text-gradient-primary">I lead execution</span> where strategy meets reality.
        </p>
      </div>
    </div>
  );
}

/* ─── Event Experience Cards ─── */
const events = [
  { name: "AACR", descriptor: "American Association for Cancer Research", icon: "🧬" },
  { name: "CES", descriptor: "Consumer Electronics Show", icon: "💡" },
  { name: "AI4", descriptor: "AI for Drug Discovery & Development", icon: "🤖" },
  { name: "LSX", descriptor: "Life Sciences & Diagnostics Exchange", icon: "🔬" },
  { name: "M&M", descriptor: "Microscopy & Microanalysis Exhibition", icon: "🔭" },
  { name: "CHABS", descriptor: "CHABS Annual Meeting", icon: "🧪" },
];

function EventGrid() {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <div className="mb-24">
      <SubHeader label="Event Experience" title="Global Stages" />
      <div
        ref={ref}
        className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      >
        {events.map((e, i) => (
          <div
            key={e.name}
            className="group glass rounded-xl p-6 flex flex-col items-center text-center gap-3 hover:glow-primary transition-all duration-500 cursor-default"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <span className="text-3xl group-hover:scale-125 transition-transform duration-300">{e.icon}</span>
            <div>
              <h4 className="font-display font-bold text-foreground text-sm">{e.name}</h4>
              <p className="text-xs text-muted-foreground mt-1">{e.descriptor}</p>
            </div>
            <MapPin className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Booth & Activation ─── */
const boothStages = [
  { src: boothConcept, caption: "Booth concept design", step: "01" },
  { src: boothSetup, caption: "On-site setup and coordination", step: "02" },
  { src: boothLive, caption: "Live activation", step: "03" },
];

function BoothSection({ onOpen }: { onOpen: (s: string, a: string) => void }) {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <div className="mb-24">
      <SubHeader label="Booth & Activation" title="Concept → Execution" />
      <div
        ref={ref}
        className={`grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      >
        {boothStages.map((b) => (
          <div key={b.step} className="relative">
            <span className="absolute top-4 left-4 z-10 text-xs font-mono text-primary bg-background/70 backdrop-blur-sm px-2 py-1 rounded-md">
              Step {b.step}
            </span>
            <ImageCard src={b.src} alt={b.caption} caption={b.caption} onOpen={onOpen} />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-6 justify-center">
        {boothStages.map((b, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{b.caption}</span>
            {i < boothStages.length - 1 && <ArrowRight className="w-3 h-3 text-primary" />}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Behind the Scenes ─── */
const behindScenes = [
  // Row 1: 2 + 1 = 3
  { src: peopleTeamBooth, caption: "Team at AACR booth", span: "md:col-span-2", aspect: "aspect-[16/9]" },
  { src: peopleAi4, caption: "AI4 2025 conference", span: "", aspect: "aspect-[3/4]" },
  // Row 2: 1 + 1 + 1 = 3
  { src: peopleLsx, caption: "LSX networking", span: "", aspect: "aspect-[4/3]" },
  { src: peopleCes, caption: "CES exhibition floor", span: "", aspect: "aspect-[4/3]" },
  { src: peopleAacrBooth, caption: "AACR Annual Meeting", span: "", aspect: "aspect-[4/3]" },
  // Row 3: 1 + 2 = 3
  { src: peopleChabs, caption: "CHABS Annual Meeting", span: "", aspect: "aspect-[3/4]" },
  { src: peopleMmBooth, caption: "Live booth engagement", span: "md:col-span-2", aspect: "aspect-[16/9]" },
  // Row 4: 1 + 1 + 1 = 3
  { src: peopleMm, caption: "M&M Exhibition", span: "", aspect: "aspect-[4/3]" },
  { src: peopleTshirt, caption: "Branded swag moments", span: "", aspect: "aspect-[4/3]" },
  { src: peopleSponsor, caption: "Sponsor connections", span: "", aspect: "aspect-[4/3]" },
  // Row 5: 3 (full width)
  { src: peopleDiscovery, caption: "Industry partnerships", span: "md:col-span-3", aspect: "aspect-[21/9]" },
];

function BehindTheScenes({ onOpen }: { onOpen: (s: string, a: string) => void }) {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <div className="mb-24">
      <SubHeader label="Behind the Scenes" title="The People" />
      <div
        ref={ref}
        className={`grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      >
        {behindScenes.map((m) => (
          <ImageCard key={m.caption} src={m.src} alt={m.caption} caption={m.caption} aspect={m.aspect} className={m.span} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}

/* ─── Campaign Assets ─── */
const downloadables = [
  { title: "GraFuture – Next-Gen Graphene Support Film", file: "/docs/GraFuture_Next-Gen_Graphene_Support_Film.pdf", cover: coverGrafuture },
  { title: "SHUIMU – Protein Expression & Purification", file: "/docs/SHUIMU_Protein_Expression_and_Purification.pdf", cover: coverProtein },
  { title: "SHUIMU – Cryo-EM AI Powerhouse for Drug Discovery", file: "/docs/SHUIMU_Cryo-EM_AI_Powerhouse_for_Drug_Discovery.pdf", cover: coverCryo },
  { title: "SHUIMU – Cryo-EM Data Collection Services", file: "/docs/SHUIMU_CRYO-EM_DATA_COLLECTION_SERVICES.pdf", cover: coverDataCollection },
];

function CampaignAssets() {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <div className="mb-24">
      <SubHeader label="Campaign Assets" title="Marketing Materials" />
      <div
        ref={ref}
        className={`grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      >
        {downloadables.map((d) => (
          <div
            key={d.file}
            className="group relative rounded-xl overflow-hidden border border-border/50 bg-card transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.15)]"
          >
            <div className="aspect-[4/3] overflow-hidden bg-card">
              <img
                src={d.cover} alt={d.title} loading="lazy" width={800} height={600}
                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-5 flex items-center justify-between gap-4">
              <span className="text-sm text-foreground font-medium leading-snug">{d.title}</span>
              <a
                href={d.file}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
              >
                <FileDown className="w-4 h-4" />
                View PDF
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Sub Header ─── */
function SubHeader({ label, title }: { label: string; title: string }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div ref={ref} className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <span className="text-primary text-xs tracking-[0.25em] uppercase">{label}</span>
      <h3 className="text-2xl md:text-3xl font-bold font-display mt-2">{title}</h3>
    </div>
  );
}

/* ─── Closing Statement ─── */
function ClosingStatement() {
  const { ref, isVisible } = useScrollReveal(0.2);
  return (
    <div
      ref={ref}
      className={`text-center mt-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
    >
      <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed italic">
        "From concept to execution, I lead marketing beyond strategy —{" "}
        <span className="text-foreground font-medium not-italic">delivering real-world impact</span> across global stages."
      </p>
    </div>
  );
}

/* ─── Main Section ─── */
export default function InTheFieldSection() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const openLightbox = (src: string, alt: string) => setLightbox({ src, alt });

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Execution & Leadership" title="In the Field" />
        <p className="text-center text-muted-foreground mt-4 mb-16 max-w-2xl mx-auto">
          Where strategy meets execution — leading marketing campaigns, events, and activations across global stages.
        </p>

        <HeroVisual />
        <EventGrid />
        <BoothSection onOpen={openLightbox} />
        <BehindTheScenes onOpen={openLightbox} />
        <CampaignAssets />
        <ClosingStatement />
      </div>

      {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />}
    </section>
  );
}
