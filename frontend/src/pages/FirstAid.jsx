import { Droplet, Bandage, AlertCircle, ShieldCheck, Hand, Sparkles } from "lucide-react";

const cleaningSteps = [
  { title: "Wash hands", desc: "Use soap & clean water for at least 20 seconds before touching the wound.", icon: <Hand /> },
  { title: "Stop the bleeding", desc: "Apply gentle pressure with a clean cloth or sterile gauze.", icon: <Droplet /> },
  { title: "Rinse the wound", desc: "Use clean running water to flush away dirt and debris. Avoid scrubbing.", icon: <Sparkles /> },
  { title: "Disinfect carefully", desc: "Apply a mild antiseptic. Avoid alcohol directly on open tissue.", icon: <ShieldCheck /> },
  { title: "Apply patch / dressing", desc: "Place the TriSense patch (or sterile dressing) flat over the wound.", icon: <Bandage /> },
];

const infectionSigns = [
  "Increasing redness or warmth around the wound",
  "Yellow / green pus or unusual fluid drainage",
  "Throbbing pain that worsens after 48 hours",
  "Foul odor from the wound site",
  "Fever, chills, or general malaise",
  "Dark pink or yellow biosensor zones on the patch",
];

const precautions = [
  "Don't use cotton balls — fibers can stick to the wound.",
  "Don't apply hydrogen peroxide or iodine on deep wounds without advice.",
  "Don't ignore puncture wounds, animal bites, or rusty metal injuries.",
  "Don't reuse single-use dressings or patches.",
  "Don't peel scabs or remove the patch prematurely.",
];

export default function FirstAid() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20" data-testid="firstaid-page">
      <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-3">Care guide</div>
      <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight max-w-3xl">
        First aid & wound care essentials.
      </h1>
      <p className="mt-4 text-slate-600 max-w-2xl">
        A simple, evidence-aligned guide for cleaning, dressing, and recognizing
        infection. Use alongside the TriSense patch for monitored healing.
      </p>

      {/* Cleaning steps */}
      <section className="mt-14">
        <h2 className="font-heading text-2xl lg:text-3xl font-medium text-slate-900 mb-8">Wound cleaning & dressing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cleaningSteps.map((s, i) => (
            <div key={i} className="rounded-3xl border border-slate-200 bg-white p-7" data-testid={`cleaning-step-${i + 1}`}>
              <div className="flex items-center justify-between mb-5">
                <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  {s.icon}
                </div>
                <div className="text-xs font-bold tracking-[0.2em] text-slate-400">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
              <h3 className="font-heading text-xl font-medium text-slate-900">{s.title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Infection signs */}
      <section className="mt-20 grid lg:grid-cols-2 gap-8">
        <div className="rounded-3xl bg-pink-50 border border-pink-200 p-8 lg:p-10" data-testid="infection-signs-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-2xl font-medium text-slate-900">Signs of infection</h3>
          </div>
          <ul className="space-y-3">
            {infectionSigns.map((sign, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-800">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pink-500 flex-shrink-0" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-yellow-50 border border-yellow-200 p-8 lg:p-10" data-testid="precautions-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-yellow-100 text-yellow-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-2xl font-medium text-slate-900">Precautions</h3>
          </div>
          <ul className="space-y-3">
            {precautions.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-800">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-yellow-500 flex-shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* When to see doctor */}
      <section className="mt-12 rounded-3xl bg-slate-900 p-8 lg:p-12 text-white" data-testid="seek-help-card">
        <div className="flex items-start gap-5 flex-wrap">
          <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-[260px]">
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-300 mb-2">Seek medical help</div>
            <h3 className="font-heading text-2xl font-medium">When to see a clinician</h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-2xl">
              Visit a doctor if the wound is deep, won't stop bleeding after 10
              minutes of pressure, was caused by a dirty/rusty object, animal
              bite, or shows TriSense critical (dark pink) status.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
