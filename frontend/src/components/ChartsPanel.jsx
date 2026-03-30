import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Bar, BarChart, XAxis, YAxis } from "recharts";

const COLORS = ["#f97316", "#34d399", "#38bdf8", "#a78bfa"];

function ChartsPanel({ stats }) {
  const predictionData = [
    { name: "Phishing", value: stats?.totals?.phishingCount ?? 0 },
    { name: "Legitimate", value: stats?.totals?.legitimateCount ?? 0 }
  ];

  const indicatorData = (stats?.topIndicators || []).map((item) => ({
    name: item._id,
    total: item.count
  }));

  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <div className="rounded-[2rem] border border-slate-800 bg-slate-900/70 p-6">
        <h3 className="text-lg font-semibold text-white">Prediction Breakdown</h3>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={predictionData} dataKey="value" innerRadius={70} outerRadius={96} paddingAngle={4}>
                {predictionData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-[2rem] border border-slate-800 bg-slate-900/70 p-6">
        <h3 className="text-lg font-semibold text-white">Common Phishing Indicators</h3>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={indicatorData}>
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 12 }} />
              <YAxis stroke="#94a3b8" allowDecimals={false} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="total" radius={[10, 10, 0, 0]} fill="#38bdf8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default ChartsPanel;

