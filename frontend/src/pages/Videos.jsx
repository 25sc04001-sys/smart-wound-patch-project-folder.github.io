import { Play, Video } from "lucide-react";

const videos = [
  {
    title: "TriSense Patch — Demo",
    desc: "A walk-through of how the patch reacts on a simulated wound under different conditions.",
    duration: "Coming soon",
  },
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
        Watch how the TriSense patch behaves across different wound scenarios.
        Videos will be embedded here for the exhibition.
      </p>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {videos.map((v, i) => (
          <div key={i} className="group rounded-3xl border border-slate-200 bg-white overflow-hidden hover:shadow-lg transition-shadow" data-testid={`video-card-${i + 1}`}>
            <div className="aspect-video relative bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-30" style={{
                backgroundImage:
                  "radial-gradient(circle at 30% 30%, rgba(13,148,136,0.6), transparent 50%), radial-gradient(circle at 70% 70%, rgba(6,182,212,0.4), transparent 50%)",
              }} />
              <div className="relative z-10 w-20 h-20 rounded-full bg-white/95 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xl">
                <Play className="w-9 h-9 text-teal-700 ml-1" fill="currentColor" />
              </div>
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur text-white text-xs font-medium">
                {v.duration}
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-2">
                <Video className="w-3.5 h-3.5" /> Video
              </div>
              <h3 className="font-heading text-xl font-medium text-slate-900">{v.title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{v.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center" data-testid="videos-placeholder-note">
        <p className="text-sm text-slate-600 max-w-xl mx-auto">
          The team's recorded demo videos will be uploaded and embedded here.
          Each card above is a placeholder ready to host a video player.
        </p>
      </div>
    </div>
  );
}
