import { useEffect, useState } from "react";
import { fetchHistory, fetchStats } from "../api/client";
import ChartsPanel from "../components/ChartsPanel";
import HistoryTable from "../components/HistoryTable";
import StatCards from "../components/StatCards";

function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [history, setHistory] = useState([]);
  const [filters, setFilters] = useState({ search: "", prediction: "" });

  useEffect(() => {
    fetchStats().then(setStats).catch(() => setStats(null));
  }, []);

  useEffect(() => {
    fetchHistory(filters)
      .then((response) => setHistory(response.data))
      .catch(() => setHistory([]));
  }, [filters]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-300/70">Threat analytics</p>
        <h1 className="text-3xl font-semibold text-white">Scan history, indicator trends, and phishing ratios</h1>
      </div>

      <StatCards stats={stats} />
      <ChartsPanel stats={stats} />
      <HistoryTable
        history={history}
        filters={filters}
        onFilterChange={(event) => setFilters((current) => ({ ...current, [event.target.name]: event.target.value }))}
      />
    </div>
  );
}

export default DashboardPage;

