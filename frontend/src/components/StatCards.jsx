import { AlertTriangle, Database, ShieldCheck, ShieldX } from "lucide-react";

const icons = {
  total: Database,
  phishing: ShieldX,
  legitimate: ShieldCheck,
  indicators: AlertTriangle
};

function StatCards({ stats }) {
  const cards = [
    { key: "total", label: "Total Scans", value: stats?.totals?.totalScans ?? 0 },
    { key: "phishing", label: "Phishing", value: stats?.totals?.phishingCount ?? 0 },
    { key: "legitimate", label: "Legitimate", value: stats?.totals?.legitimateCount ?? 0 },
    {
      key: "indicators",
      label: "Top Indicator",
      value: stats?.topIndicators?.[0]?._id || "No data yet"
    }
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = icons[card.key];
        return (
          <div key={card.label} className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{card.label}</p>
              <div className="rounded-2xl bg-slate-800/80 p-3 text-sky-300">
                <Icon size={18} />
              </div>
            </div>
            <p className="mt-6 text-3xl font-semibold text-white">{card.value}</p>
          </div>
        );
      })}
    </div>
  );
}

export default StatCards;

