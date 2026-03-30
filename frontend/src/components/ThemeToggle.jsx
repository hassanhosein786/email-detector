import { Moon, Sun } from "lucide-react";

function ThemeToggle({ darkMode, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/60 px-3 py-2 text-sm text-slate-200 transition hover:border-sky-400 hover:text-white"
    >
      {darkMode ? <Sun size={16} /> : <Moon size={16} />}
      {darkMode ? "Light" : "Dark"}
    </button>
  );
}

export default ThemeToggle;

