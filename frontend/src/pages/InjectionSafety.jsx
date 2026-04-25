import { ShieldCheck, Syringe, Sparkles, Trash2, AlertCircle } from "lucide-react";

const hygiene = [
  { title: "Hand hygiene", desc: "Wash with soap & water for 20s before and after handling injection sites." },
  { title: "Single-use only", desc: "Always use a fresh, sealed needle. Never reuse syringes between people." },
  { title: "Sanitize the site", desc: "Wipe the skin with 70% isopropyl alcohol and let it dry before injection." },
  { title: "Verify expiry", desc: "Check medication label, dose, and expiration date before drawing up." },
];

const safeInjection = [
  "Use the right gauge needle for the right route (SC / IM / IV).",
  "Insert at the correct angle and aspirate if required by protocol.",
  "Inject slowly to reduce tissue damage and discomfort.",
  "Do not recap used needles — risk of accidental needle-stick.",
  "Dispose of sharps in an approved puncture-proof container.",
];

const contamination = [
  { title: "Cross-contamination", desc: "Never share vials, syringes, or fingers between patients." },
  { title: "Aseptic technique", desc: "Maintain a sterile field; don't touch the needle or vial top after cleaning." },
  { title: "Surface hygiene", desc: "Disinfect the work surface before & after each procedure." },
  { title: "PPE", desc: "Wear gloves; consider mask & apron for higher-risk procedures." },
];

export default function InjectionSafety() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20" data-testid="safety-page">
      <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-3">Safety awareness</div>
      <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight max-w-3xl">
        Injection & contamination safety.
      </h1>
      <p className="mt-4 text-slate-600 max-w-2xl">
        Whether at home or in a clinical setting, basic hygiene practices
        prevent the majority of post-injection infections and complications.
      </p>

      {/* Hygiene practices */}
      <section className="mt-14">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="font-heading text-2xl lg:text-3xl font-medium text-slate-900">Hygiene practices</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {hygiene.map((h, i) => (
            <div key={i} className="rounded-3xl border border-slate-200 bg-white p-7" data-testid={`hygiene-${i + 1}`}>
              <div className="text-xs font-bold tracking-[0.2em] text-teal-600 mb-3">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-heading text-lg font-medium text-slate-900">{h.title}</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Safe injection */}
      <section className="mt-20 grid lg:grid-cols-2 gap-8">
        <div className="rounded-3xl bg-cyan-50 border border-cyan-200 p-8 lg:p-10" data-testid="safe-injection-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-cyan-100 text-cyan-700 flex items-center justify-center">
              <Syringe className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-2xl font-medium text-slate-900">Safe injection awareness</h3>
          </div>
          <ul className="space-y-3">
            {safeInjection.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-800">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-500 flex-shrink-0" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-8 lg:p-10" data-testid="contamination-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-heading text-2xl font-medium text-slate-900">Contamination prevention</h3>
          </div>
          <div className="space-y-5">
            {contamination.map((c, i) => (
              <div key={i}>
                <div className="font-heading text-base font-medium text-slate-900">{c.title}</div>
                <div className="text-sm text-slate-700 mt-1">{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disposal */}
      <section className="mt-12 rounded-3xl bg-slate-900 p-8 lg:p-12 text-white grid md:grid-cols-[auto_1fr] gap-6 items-start" data-testid="disposal-card">
        <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
          <Trash2 className="w-6 h-6" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-300 mb-2">Sharps disposal</div>
          <h3 className="font-heading text-2xl font-medium">Dispose of needles responsibly</h3>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed max-w-3xl">
            Place used sharps in a puncture-resistant, leak-proof container.
            Never throw needles in regular trash or flush them. Most pharmacies
            and hospitals offer sharps return programs.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-xs text-yellow-300">
            <AlertCircle className="w-4 h-4" /> A single needle-stick injury can transmit life-altering infections.
          </div>
        </div>
      </section>
    </div>
  );
}
