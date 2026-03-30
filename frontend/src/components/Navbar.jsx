import { ShieldCheck } from "lucide-react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="rounded-2xl border border-sky-400/30 bg-sky-500/10 p-2 text-sky-300">
            <ShieldCheck size={22} />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300/80">Cyber AI</p>
            <p className="text-base font-semibold text-white">Phishing Detector</p>
          </div>
        </NavLink>
        <div className="flex items-center gap-3">
          {[
            ["/", "Home"],
            ["/analyzer", "Analyzer"],
            ["/dashboard", "Dashboard"]
          ].map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition ${
                  isActive
                    ? "bg-sky-500 text-slate-950"
                    : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
