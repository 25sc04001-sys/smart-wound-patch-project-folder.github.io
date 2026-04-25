import { Microscope, ShieldCheck, Droplets, Beaker, Activity, Thermometer } from "lucide-react";

export default function Learn() {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20" data-testid="learn-page">
      <div className="text-xs uppercase tracking-[0.2em] font-bold text-teal-600 mb-3">The science</div>
      <h1 className="font-heading text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight max-w-3xl">
        Learn the patch — chemistry meets care.
      </h1>
      <p className="mt-4 text-slate-600 max-w-2xl">
        TriSense uses three naturally derived indicators in distinct zones. Each
        responds to a different signal from the wound microenvironment.
      </p>

      {/* Sensor zones */}
      <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        <SensorPanel
          color="pink"
          icon={<Microscope className="w-6 h-6" />}
          name="Anthocyanin"
          subtitle="pH-Sensitive Zone"
          principle="A natural plant pigment that changes color with pH — red/purple in neutral conditions and dark pink under acidic conditions."
          trigger="Acidic wound environment (pH < 6)"
          readout="Dark pink"
          meaning="Indicates infection risk — many pathogens lower wound pH as they metabolize."
        />
        <SensorPanel
          color="yellow"
          icon={<ShieldCheck className="w-6 h-6" />}
          name="Curcumin"
          subtitle="Bacterial Activity Zone"
          principle="A pigment from turmeric whose color shifts in the presence of bacterial enzymes and reactive species."
          trigger="Bacterial enzyme activity"
          readout="Dark yellow / amber"
          meaning="Signals active microbial growth before clinical symptoms appear."
        />
        <SensorPanel
          color="cyan"
          icon={<Droplets className="w-6 h-6" />}
          name="Hydrogel"
          subtitle="Moisture & Temperature Zone"
          principle="A water-absorbing polymer matrix that visibly swells and changes opacity with moisture and slight temperature changes."
          trigger="Excess exudate or local heat"
          readout="Visible spread / swelling"
          meaning="Early indicator of inflammation or compromised dressing seal."
        />
      </div>

      {/* How it works */}
      <div className="mt-20">
        <h2 className="font-heading text-3xl font-medium text-slate-900 tracking-tight">How a single scan works</h2>
        <div className="mt-10 grid md:grid-cols-4 gap-5">
          <Step n="01" title="Apply" desc="Place patch on the cleaned wound." icon={<Activity className="w-5 h-5" />} />
          <Step n="02" title="React" desc="Sensor zones respond to pH, microbes, and moisture." icon={<Beaker className="w-5 h-5" />} />
          <Step n="03" title="Capture" desc="Photograph the patch with phone camera." icon={<Thermometer className="w-5 h-5" />} />
          <Step n="04" title="Analyze" desc="App reads color zones and reports status." icon={<Microscope className="w-5 h-5" />} />
        </div>
      </div>

      {/* Color legend */}
      <div className="mt-20 rounded-3xl border border-slate-200 bg-white p-8 lg:p-10">
        <h3 className="font-heading text-2xl font-medium text-slate-900">Color → Status legend</h3>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Legend swatch="bg-pink-500" label="Dark Pink" status="Critical" desc="Acidic pH → infection risk" />
          <Legend swatch="bg-yellow-500" label="Dark Yellow" status="Alert" desc="Bacterial enzyme activity" />
          <Legend swatch="bg-cyan-500" label="Hydrogel Spread" status="Alert" desc="Moisture / temperature shift" />
        </div>
      </div>
    </div>
  );
}

function SensorPanel({ color, icon, name, subtitle, principle, trigger, readout, meaning }) {
  const palettes = {
    pink: { bg: "bg-pink-50", border: "border-pink-200", chip: "bg-pink-100 text-pink-700", dot: "bg-pink-500" },
    yellow: { bg: "bg-yellow-50", border: "border-yellow-200", chip: "bg-yellow-100 text-yellow-700", dot: "bg-yellow-500" },
    cyan: { bg: "bg-cyan-50", border: "border-cyan-200", chip: "bg-cyan-100 text-cyan-700", dot: "bg-cyan-500" },
  }[color];

  return (
    <div className={`rounded-3xl border ${palettes.border} ${palettes.bg} p-8`} data-testid={`learn-panel-${color}`}>
      <div className="flex items-center justify-between">
        <div className={`w-12 h-12 rounded-2xl ${palettes.chip} flex items-center justify-center`}>{icon}</div>
        <span className={`w-3 h-3 rounded-full ${palettes.dot}`} />
      </div>
      <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mt-6">{subtitle}</div>
      <h3 className="font-heading text-2xl font-medium text-slate-900 mt-1">{name}</h3>
      <p className="text-sm text-slate-700 mt-4 leading-relaxed">{principle}</p>
      <div className="mt-6 space-y-3">
        <Row k="Trigger" v={trigger} />
        <Row k="Reads as" v={readout} />
        <Row k="Means" v={meaning} />
      </div>
    </div>
  );
}

function Row({ k, v }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-slate-400">{k}</div>
      <div className="text-sm text-slate-800 mt-0.5">{v}</div>
    </div>
  );
}

function Step({ n, title, desc, icon }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="text-xs font-bold tracking-[0.2em] text-teal-600">{n}</div>
        <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">{icon}</div>
      </div>
      <div className="font-heading text-lg font-medium text-slate-900">{title}</div>
      <div className="text-sm text-slate-600 mt-1">{desc}</div>
    </div>
  );
}

function Legend({ swatch, label, status, desc }) {
  return (
    <div className="flex items-start gap-4">
      <div className={`w-12 h-12 rounded-2xl ${swatch} shadow-inner`} />
      <div>
        <div className="font-heading text-lg font-medium text-slate-900">{label}</div>
        <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400">{status}</div>
        <div className="text-sm text-slate-600 mt-1">{desc}</div>
      </div>
    </div>
  );
}
