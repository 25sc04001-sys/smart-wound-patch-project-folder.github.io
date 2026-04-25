import { Link } from "react-router-dom";
import { ScanLine, BookOpen, Stethoscope, Activity, ShieldCheck, Sparkles, ArrowRight, Droplets, Thermometer, Microscope, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import VideoPlayer from "@/components/VideoPlayer";
import { PROJECT_DESCRIPTION, PROJECT_USES } from "@/lib/projectInfo";

export default function Home() {
  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 70% 30%, rgba(13,148,136,0.12), transparent 60%), radial-gradient(ellipse 70% 50% at 20% 70%, rgba(6,182,212,0.10), transparent 60%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-24 lg:pt-32 lg:pb-36">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-[0.2em] mb-6 fade-up" data-testid="hero-badge">
                <Sparkles className="w-3.5 h-3.5" />
                Student Innovation • Biosensors
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-semibold text-slate-900 leading-[1.05] tracking-tight fade-up-delay-1">
                Smart Healing,
                <br />
                <span className="text-teal-600">Real-Time Care.</span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl fade-up-delay-2">
                TriSense Heal Patch monitors wounds through three color-changing
                biosensors — detecting pH shifts, bacterial activity, and
                moisture in real time, right on the skin.
              </p>
              <div className="mt-10 flex flex-wrap gap-3 fade-up-delay-3">
                <Button
                  asChild
                  className="rounded-full bg-teal-600 hover:bg-teal-700 text-white px-7 py-6 text-base font-medium shadow-sm"
                  data-testid="hero-scan-button"
                >
                  <Link to="/scan">
                    <ScanLine className="w-4 h-4 mr-2" /> Scan Patch
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full px-7 py-6 text-base font-medium border-slate-300"
                  data-testid="hero-learn-button"
                >
                  <Link to="/learn">
                    <BookOpen className="w-4 h-4 mr-2" /> Learn More
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="rounded-full px-7 py-6 text-base font-medium text-slate-700 hover:bg-slate-100"
                  data-testid="hero-firstaid-button"
                >
                  <Link to="/first-aid">
                    <Stethoscope className="w-4 h-4 mr-2" /> First Aid Guide
                  </Link>
                </Button>
              </div>

              <div className="mt-14 grid grid-cols-3 gap-6 max-w-md">
                <Stat label="Sensors" value="3" />
                <Stat label="Real-time" value="< 5s" />
                <Stat label="Non-invasive" value="100%" />
              </div>
            </div>

            <div className="lg:col-span-5 relative fade-up-delay-2">
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-teal-100 via-cyan-50 to-emerald-50 border border-teal-100 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1770320742520-99d616bba277?crop=entropy&cs=srgb&fm=jpg&w=940&q=80"
                  alt="Biosensor visualization"
                  className="w-full h-full object-cover mix-blend-multiply opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-teal-900/30 via-transparent to-cyan-200/20" />
                <div className="absolute bottom-6 left-6 right-6 glass-card rounded-2xl p-5 border border-white/40">
                  <div className="text-xs uppercase tracking-[0.2em] text-teal-700 font-bold mb-1">
                    Live Status
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-heading text-2xl font-semibold text-slate-900">
                        Healing Stable
                      </div>
                      <div className="text-xs text-slate-600">
                        pH neutral · No bacterial activity
                      </div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center pulse-ring">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED VIDEO + PROJECT DESCRIPTION */}
      <section className="py-20 lg:py-28 bg-gradient-to-b from-slate-50 to-white" data-testid="home-featured-video">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <VideoPlayer
                src="/videos/trisense-demo.mp4"
                title="TriSense Heal Patch — Project Demo"
              />
            </div>
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-[0.2em] mb-4">
                <PlayCircle className="w-3.5 h-3.5" /> About the project
              </div>
              <h2 className="font-heading text-3xl lg:text-4xl font-medium text-slate-900 tracking-tight">
                A bio-responsive patch that speaks color.
              </h2>
              <p className="mt-5 text-slate-700 leading-relaxed text-[15px]">
                {PROJECT_DESCRIPTION.split("\n\n")[0]}
              </p>
              <div className="mt-6">
                <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mb-3">Designed for</div>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_USES.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white border border-teal-200 text-teal-700 text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex gap-3">
                <Button asChild className="rounded-full bg-teal-600 hover:bg-teal-700" data-testid="home-watch-demo-link">
                  <Link to="/videos"><PlayCircle className="w-4 h-4 mr-2" /> Watch full demo</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full" data-testid="home-team-link">
                  <Link to="/team">Read more →</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SENSOR PREVIEW */}
      <section className="py-20 lg:py-28 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-3">
              Three sensing zones
            </div>
            <h2 className="font-heading text-3xl lg:text-4xl font-medium text-slate-900 tracking-tight">
              One patch. Three intelligent biosensors working together.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <SensorCard
              icon={<Microscope className="w-6 h-6" />}
              accent="bg-pink-100 text-pink-700"
              dot="bg-pink-500"
              title="Anthocyanin"
              subtitle="pH Detection"
              description="Turns dark pink when wound pH becomes acidic — a hallmark of bacterial infection."
            />
            <SensorCard
              icon={<ShieldCheck className="w-6 h-6" />}
              accent="bg-yellow-100 text-yellow-700"
              dot="bg-yellow-500"
              title="Curcumin"
              subtitle="Bacterial Activity"
              description="Shifts to dark yellow when bacterial enzymes are present, signaling infection risk."
            />
            <SensorCard
              icon={<Droplets className="w-6 h-6" />}
              accent="bg-cyan-100 text-cyan-700"
              dot="bg-cyan-500"
              title="Hydrogel"
              subtitle="Moisture & Temperature"
              description="Visible spread indicates excess moisture or rising temperature near the wound."
            />
          </div>

          <div className="mt-12">
            <Link
              to="/learn"
              className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-medium"
              data-testid="learn-cta-link"
            >
              Explore the science <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK ACCESS */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <h2 className="font-heading text-3xl lg:text-4xl font-medium text-slate-900 tracking-tight max-w-2xl">
            A complete companion for safer wound care.
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <QuickCard to="/scan" icon={<ScanLine />} title="Scan Patch" desc="Camera or upload-based color analysis." testId="quick-scan" />
            <QuickCard to="/first-aid" icon={<Stethoscope />} title="First Aid" desc="Wound cleaning, dressing & infection signs." testId="quick-first-aid" />
            <QuickCard to="/injection-safety" icon={<ShieldCheck />} title="Injection Safety" desc="Hygiene & contamination prevention." testId="quick-injection" />
            <QuickCard to="/videos" icon={<Thermometer />} title="Demo Videos" desc="See the patch in action." testId="quick-videos" />
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="font-heading text-3xl font-semibold text-slate-900">{value}</div>
      <div className="text-xs uppercase tracking-[0.2em] text-slate-400 font-bold mt-1">{label}</div>
    </div>
  );
}

function SensorCard({ icon, accent, dot, title, subtitle, description }) {
  return (
    <div className="bg-slate-50 rounded-3xl border border-slate-200 p-8 hover:shadow-md transition-shadow group" data-testid={`sensor-card-${title.toLowerCase()}`}>
      <div className="flex items-center justify-between mb-6">
        <div className={`w-12 h-12 rounded-2xl ${accent} flex items-center justify-center`}>
          {icon}
        </div>
        <div className={`w-3 h-3 rounded-full ${dot} group-hover:scale-125 transition-transform`} />
      </div>
      <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mb-2">{subtitle}</div>
      <h3 className="font-heading text-2xl font-medium text-slate-900 mb-3">{title}</h3>
      <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
    </div>
  );
}

function QuickCard({ to, icon, title, desc, testId }) {
  return (
    <Link
      to={to}
      className="group bg-white rounded-3xl border border-slate-200 p-6 hover:border-teal-400 hover:shadow-md transition-all"
      data-testid={testId}
    >
      <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-colors">
        {icon}
      </div>
      <div className="font-heading font-medium text-slate-900 text-lg">{title}</div>
      <div className="text-sm text-slate-600 mt-1">{desc}</div>
      <div className="mt-4 flex items-center gap-1 text-xs font-medium text-teal-600">
        Open <ArrowRight className="w-3 h-3" />
      </div>
    </Link>
  );
}
