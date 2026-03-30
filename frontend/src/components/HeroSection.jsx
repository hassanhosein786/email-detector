import { Link } from "react-router-dom";
import { ArrowRight, Radar, ShieldAlert, Waypoints } from "lucide-react";

function HeroSection() {
  return (
    <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
      <div className="space-y-6">
        <span className="inline-flex rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-sky-300">
          Full-stack cybersecurity project
        </span>
        <div className="space-y-4">
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Detect suspicious emails with blended AI classification and phishing heuristics.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-300">
            Analyze pasted email text, surface high-risk indicators, highlight dangerous phrases, and track
            historical scans through a polished security dashboard.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link
            to="/analyzer"
            className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            Start Analysis
            <ArrowRight size={18} />
          </Link>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-6 py-3 font-semibold text-slate-100 transition hover:border-slate-500"
          >
            View Dashboard
          </Link>
        </div>
      </div>
      <div className="rounded-[2rem] border border-slate-800/80 bg-slate-900/70 p-6 shadow-glow">
        <div className="grid gap-4">
          {[
            {
              icon: ShieldAlert,
              title: "Blended Risk Engine",
              text: "Combines ML confidence with rule-based indicators for realistic analyst-style scoring."
            },
            {
              icon: Radar,
              title: "Indicator Highlighting",
              text: "Flags urgency, credential theft language, suspicious links, spoofing, threats, and payments."
            },
            {
              icon: Waypoints,
              title: "Deployable Architecture",
              text: "React frontend, Express API, MongoDB persistence, and FastAPI ML service deploy separately."
            }
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300">
                <Icon size={22} />
              </div>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

