import { Play, Video, Sparkles } from "lucide-react";
import VideoPlayer from "@/components/VideoPlayer";
import { PROJECT_DESCRIPTION } from "@/lib/projectInfo";

const explainers = [
  {
    title: "Anthocyanin pH Sensor",
    desc: "How natural pigments shift color as wound pH drops.",
    duration: "Coming soon",
  },
  {
    title: "Curcumin Bacterial Sensor",
    desc: "Detecting bacterial enzymes through visible color change.",
    duration: "Coming soon",
  },
  {
    title: "Hydrogel Moisture & Temperature",
    desc: "Polymer matrix responding to local heat and exudate.",
    duration: "Coming soon",
  },
];

export default function Videos() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20" data-testid="videos-page">
      <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-3">See it in action</div>
      <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight max-w-3xl">
        Demonstration & explanation videos.
      </h1>
      <p className="mt-4 text-slate-600 max-w-2xl">
        Watch how the TriSense Heal Patch behaves across different wound scenarios.
      </p>

      {/* FEATURED VIDEO */}
      <section className="mt-12 grid lg:grid-cols-5 gap-8 items-start" data-testid="featured-video-section">
        <div className="lg:col-span-3">
          <VideoPlayer
            src="/videos/trisense-demo.mp4"
            title="TriSense Heal Patch — Project Demo"
          />
        </div>
        <div className="lg:col-span-2">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Featured
          </div>
          <h2 className="font-heading text-2xl lg:text-3xl font-medium text-slate-900 tracking-tight">
            The official project demo.
          </h2>
          <p className="mt-4 text-slate-700 leading-relaxed text-sm">
            {PROJECT_DESCRIPTION.split("\n\n")[0]}
          </p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            <Stat label="Sensors" value="3" />
            <Stat label="Non-invasive" value="100%" />
            <Stat label="Read time" value="< 5s" />
          </div>
        </div>
      </section>

      {/* EXPLAINER CARDS */}
      <section className="mt-20">
        <h3 className="font-heading text-2xl font-medium text-slate-900 tracking-tight">
          Sensor explainers
        </h3>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {explainers.map((v, i) => (
            <div key={i} className="group rounded-3xl border border-slate-200 bg-white overflow-hidden hover:shadow-lg transition-shadow" data-testid={`video-card-${i + 1}`}>
              <div className="aspect-video relative bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-30" style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 30%, rgba(13,148,136,0.6), transparent 50%), radial-gradient(circle at 70% 70%, rgba(6,182,212,0.4), transparent 50%)",
                }} />
                <div className="relative z-10 w-16 h-16 rounded-full bg-white/95 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                  <Play className="w-7 h-7 text-teal-700 ml-1" fill="currentColor" />
                </div>
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur text-white text-xs font-medium">
                  {v.duration}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-2">
                  <Video className="w-3.5 h-3.5" /> Explainer
                </div>
                <h3 className="font-heading text-xl font-medium text-slate-900">{v.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3">
      <div className="font-heading text-2xl font-semibold text-slate-900">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold mt-1">{label}</div>
    </div>
  );
}
