import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionHeader } from "./StorySection";
import { Play, Film, Target, TrendingUp, Users, Megaphone, BarChart3, Award, Star } from "lucide-react";

// Local YouTube thumbnails
import thumbLifeline from "@/assets/yt-thumb-GR-U1OS2iHs.jpg";
import thumbDeeptech from "@/assets/yt-thumb-x7a4DvYNKI0.jpg";
import thumbAidrug from "@/assets/yt-thumb-L2rkl2ZAKCE.jpg";
import thumbAib2b from "@/assets/yt-thumb-P2dEQEUCUfQ.jpg";
import thumbFunnel from "@/assets/yt-thumb-SDrDmDL1iRU.jpg";
import thumbContent from "@/assets/yt-thumb-clyxdoZJIBk.jpg";

/* ── helpers ── */
function ytEmbed(id: string) { return `https://www.youtube.com/embed/${id}`; }

/* ── data ── */
const flagship = {
  videoId: "GR-U1OS2iHs",
  thumb: thumbLifeline,
  title: "Lifeline",
  subtitle: "Qualcomm Snapdragon × Award-Winning Branded Film",
  awards: ["Cannes Lions", "D&AD", "The One Show", "Spikes Asia"],
  description: "A cinematic branded thriller that transforms complex mobile technology into an immersive narrative experience, integrating Snapdragon innovation directly into storytelling.",
  role: "Led integrated marketing and storytelling execution, bridging product technology with cinematic narrative to deliver a globally recognized campaign.",
};

const commercials = [
  { videoId: "x7a4DvYNKI0", thumb: thumbDeeptech, title: "Turning Deep Tech into Compelling Stories", description: "Translating complex AI and biotech innovation into engaging visual narratives that educate and convert." },
  { videoId: "L2rkl2ZAKCE", thumb: thumbAidrug, title: "AI Drug Discovery Story", description: "Simplifying complex science through cinematic storytelling." },
];

const webinars = [
  { videoId: "P2dEQEUCUfQ", thumb: thumbAib2b, title: "AI in B2B Marketing", description: "Live session on leveraging AI for pipeline acceleration." },
  { videoId: "SDrDmDL1iRU", thumb: thumbFunnel, title: "Full-Funnel Demand Gen", description: "Strategy workshop driving registration and qualified leads." },
  { videoId: "clyxdoZJIBk", thumb: thumbContent, title: "Content-Led Growth", description: "How thought leadership drives qualified pipeline." },
  { podcastUrl: "https://podcasts.apple.com/us/podcast/fda-perspectives-on-ai-in-biometrics-key-pitfalls-bias/id1827568421?i=1000746146463", title: "FDA Perspectives on AI in Biometrics", description: "Podcast exploring key pitfalls, bias, and regulatory insights for AI in clinical trials." },
];

const impactPoints = [
  { icon: Film, text: "Translated complex technologies into compelling narratives" },
  { icon: Target, text: "Integrated storytelling into full-funnel demand generation" },
  { icon: TrendingUp, text: "Supported lead generation, education, and conversion" },
  { icon: Users, text: "Delivered both creative excellence and measurable business impact" },
];

/* ── Inline player ── */
function VideoPlayer({ videoId, thumb, aspect = "video" }: { videoId: string; thumb: string; aspect?: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`relative ${aspect === "ultra" ? "aspect-[2.35/1]" : aspect === "wide" ? "aspect-[21/9]" : "aspect-video"} overflow-hidden bg-card`}>
      {playing ? (
        <iframe
          src={`${ytEmbed(videoId)}?autoplay=1&rel=0`}
          className="absolute inset-0 w-full h-full"
          allow="autoplay; encrypted-media"
          allowFullScreen
          title="Video"
        />
      ) : (
        <>
          <img src={thumb} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
          <button onClick={() => setPlaying(true)} className="absolute inset-0 flex items-center justify-center z-10" aria-label="Play video">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/40 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:bg-primary/30 group-hover:border-primary/60 group-hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)]">
              <Play className="w-7 h-7 md:w-8 md:h-8 text-primary fill-primary/30 ml-1" />
            </div>
          </button>
        </>
      )}
    </div>
  );
}

/* ── Small video card ── */
function VideoCard({ videoId, thumb, podcastUrl, title, description }: { videoId?: string; thumb?: string; podcastUrl?: string; title: string; description: string }) {
  return (
    <div className="group relative rounded-2xl overflow-hidden border border-border/50 bg-card transition-all duration-500 hover:border-primary/30 hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.15)]">
      {videoId && thumb ? (
        <VideoPlayer videoId={videoId} thumb={thumb} />
      ) : podcastUrl ? (
        <a href={podcastUrl} target="_blank" rel="noopener noreferrer" className="relative aspect-video flex items-center justify-center bg-gradient-to-br from-card to-secondary overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          <div className="relative flex flex-col items-center gap-3 z-10">
            <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/30 transition-all duration-500">
              <Play className="w-7 h-7 text-primary fill-primary/30 ml-0.5" />
            </div>
            <span className="text-xs text-muted-foreground tracking-wide uppercase">Listen on Apple Podcasts</span>
          </div>
        </a>
      ) : null}
      <div className="p-5 md:p-6">
        <h3 className="text-lg font-semibold font-display text-foreground mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

/* ── Main Section ── */
export default function VideoShowcaseSection() {
  const { ref: flagRef, isVisible: flagVisible } = useScrollReveal(0.05);
  const { ref: commRef, isVisible: commVisible } = useScrollReveal(0.1);
  const { ref: webRef, isVisible: webVisible } = useScrollReveal(0.1);
  const { ref: impactRef, isVisible: impactVisible } = useScrollReveal(0.15);

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Creative Portfolio" title="Video & Storytelling" />
        <p className="text-center text-muted-foreground mt-4 mb-20 max-w-2xl mx-auto text-lg leading-relaxed">
          Where cinematic craft meets demand generation — from award-winning branded films to high-converting webinar programs.
        </p>

        {/* ── Flagship ── */}
        <div
          ref={flagRef}
          className={`mb-28 transition-all duration-1000 ${flagVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
        >
          <div className="group relative rounded-3xl overflow-hidden border border-border/50 bg-card shadow-[0_0_80px_-20px_hsl(var(--primary)/0.08)]">
            <VideoPlayer videoId={flagship.videoId} thumb={flagship.thumb} aspect="ultra" />

            {/* Info overlay below video */}
            <div className="p-8 md:p-12">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Award className="w-5 h-5 text-accent" />
                {flagship.awards.map((a) => (
                  <span key={a} className="text-xs tracking-wide uppercase px-3 py-1 rounded-full border border-accent/30 text-accent bg-accent/5 font-medium">
                    {a}
                  </span>
                ))}
              </div>

              <h3 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
                {flagship.title}
              </h3>
              <p className="text-sm text-primary tracking-wide uppercase mb-5 font-medium">
                {flagship.subtitle}
              </p>
              <p className="text-muted-foreground text-base leading-relaxed max-w-3xl mb-6">
                {flagship.description}
              </p>

              <div className="border-t border-border/50 pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground uppercase tracking-wide">My Role</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  {flagship.role}
                </p>
              </div>
            </div>
          </div>
        </div>



        {/* ── Commercials ── */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-8">
            <Megaphone className="w-5 h-5 text-accent" />
            <h3 className="text-2xl font-bold font-display">Commercial Campaigns</h3>
          </div>
          <div
            ref={commRef}
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-1000 ${commVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          >
            {commercials.map((v) => (
              <VideoCard key={v.videoId} {...v} />
            ))}
          </div>
        </div>

        {/* ── Webinars ── */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-3">
            <BarChart3 className="w-5 h-5 text-primary" />
            <h3 className="text-2xl font-bold font-display">Demand Generation & Webinar Strategy</h3>
          </div>
          <p className="text-muted-foreground mb-8 max-w-xl text-sm leading-relaxed">
            Executed full-funnel webinar programs to drive lead generation, technical education, and conversion.
          </p>
          <div
            ref={webRef}
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-1000 ${webVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          >
            {webinars.map((v) => (
              <VideoCard key={v.videoId ?? v.podcastUrl} {...v} />
            ))}
          </div>
        </div>

        {/* ── My Role & Impact ── */}
        <div
          ref={impactRef}
          className={`relative rounded-2xl border border-border/50 bg-card/50 p-8 md:p-12 transition-all duration-1000 ${impactVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
        >
          <h3 className="text-2xl font-bold font-display mb-8 text-center">
            My Role & <span className="text-gradient-primary">Impact</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {impactPoints.map((pt, i) => {
              const Icon = pt.icon;
              return (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed pt-2">{pt.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
