import { Link } from "react-router-dom";
import { Activity, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="border-t border-slate-200 bg-white mt-20"
      data-testid="main-footer"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-heading font-bold text-lg">
              TriSense Heal Patch
            </span>
          </div>
          <p className="text-sm text-slate-600 max-w-md leading-relaxed">
            A smart wound monitoring patch that detects infection signs through
            color-changing biosensors — designed by students for safer, smarter
            healing.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mb-3">
            Explore
          </div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/scan" className="text-slate-600 hover:text-teal-600">Scan Patch</Link></li>
            <li><Link to="/learn" className="text-slate-600 hover:text-teal-600">How It Works</Link></li>
            <li><Link to="/first-aid" className="text-slate-600 hover:text-teal-600">First Aid Guide</Link></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-slate-400 mb-3">
            Project
          </div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/team" className="text-slate-600 hover:text-teal-600">Team</Link></li>
            <li><Link to="/videos" className="text-slate-600 hover:text-teal-600">Videos</Link></li>
            <li><Link to="/qr" className="text-slate-600 hover:text-teal-600">QR Access</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            © 2026 TriSense Heal Patch — Student Innovation Project.
          </div>
          <div className="text-xs text-slate-500 flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-pink-500 fill-pink-500" /> for safer healing
          </div>
        </div>
      </div>
    </footer>
  );
}
