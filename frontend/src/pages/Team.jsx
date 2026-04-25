import { Users, Sparkles } from "lucide-react";
import { PROJECT_DESCRIPTION, PROJECT_USES } from "@/lib/projectInfo";

const members = [
  "Aditi Singh",
  "Ali Asgar Sakir Husain Anandwala",
  "Anup Rajendra Tanwar",
  "Bapat Vrinda Kedar",
  "Chaudhari Dhruvikumari ShaileshBhai",
  "Dixit Devanshi Hemkant",
];

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

const palette = [
  "bg-teal-100 text-teal-700",
  "bg-cyan-100 text-cyan-700",
  "bg-emerald-100 text-emerald-700",
  "bg-pink-100 text-pink-700",
  "bg-yellow-100 text-yellow-700",
  "bg-sky-100 text-sky-700",
];

export default function Team() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20" data-testid="team-page">
      <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-3">The team</div>
      <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight max-w-3xl">
        Meet the minds behind TriSense Heal Patch.
      </h1>
      <p className="mt-4 text-slate-600 max-w-2xl">
        A student innovation team building biosensor-driven wound monitoring —
        bridging chemistry, electronics, and human-centered care.
      </p>

      {/* Project description */}
      <section className="mt-14 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-8 lg:p-10" data-testid="project-description">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600">Project</div>
          </div>
          <h2 className="font-heading text-3xl font-medium text-slate-900">TriSense Heal Patch</h2>
          <div className="mt-4 space-y-4 text-slate-700 leading-relaxed text-[15px]">
            {PROJECT_DESCRIPTION.split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <div className="mt-6">
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mb-3">Applications</div>
            <div className="flex flex-wrap gap-2">
              {PROJECT_USES.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-medium border border-teal-100">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Biosensors", "pH-sensitive", "Antibacterial", "Hydrogel", "Phone-readable", "Biodegradable"].map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-teal-600 to-cyan-600 p-8 lg:p-10 text-white" data-testid="team-stats">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-100">Team size</div>
          <div className="font-heading text-6xl font-semibold mt-2">{members.length}</div>
          <p className="mt-3 text-sm text-teal-50 leading-relaxed">
            Multidisciplinary student researchers collaborating across
            chemistry, biology, electronics, and design.
          </p>
        </div>
      </section>

      {/* Members */}
      <section className="mt-12">
        <h2 className="font-heading text-2xl lg:text-3xl font-medium text-slate-900 mb-8">Members</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {members.map((name, i) => (
            <div key={name} className="rounded-3xl border border-slate-200 bg-white p-6 flex items-center gap-4 hover:shadow-md transition-shadow" data-testid={`team-member-${i + 1}`}>
              <div className={`w-14 h-14 rounded-2xl ${palette[i % palette.length]} flex items-center justify-center font-heading font-semibold text-lg flex-shrink-0`}>
                {initials(name)}
              </div>
              <div className="min-w-0">
                <div className="font-heading text-base font-medium text-slate-900 leading-tight">{name}</div>
                <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mt-1">Member</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
