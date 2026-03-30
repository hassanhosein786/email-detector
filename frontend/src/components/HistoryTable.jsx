import { formatDate } from "../lib/utils";

function HistoryTable({ history, filters, onFilterChange }) {
  return (
    <div className="rounded-[2rem] border border-slate-800 bg-slate-900/70 p-6">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">Scan History</h2>
          <p className="text-sm text-slate-400">Search saved analyses and review previous classifications.</p>
        </div>
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            name="search"
            value={filters.search}
            onChange={onFilterChange}
            placeholder="Search subject, sender, or email text"
            className="rounded-full border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-sky-400"
          />
          <select
            name="prediction"
            value={filters.prediction}
            onChange={onFilterChange}
            className="rounded-full border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none focus:border-sky-400"
          >
            <option value="">All results</option>
            <option value="Phishing">Phishing</option>
            <option value="Legitimate">Legitimate</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-slate-400">
            <tr className="border-b border-slate-800">
              <th className="pb-4 pr-6">Date</th>
              <th className="pb-4 pr-6">Subject</th>
              <th className="pb-4 pr-6">Sender</th>
              <th className="pb-4 pr-6">Prediction</th>
              <th className="pb-4 pr-6">Risk</th>
              <th className="pb-4 pr-6">Indicators</th>
            </tr>
          </thead>
          <tbody>
            {history.length ? (
              history.map((entry) => (
                <tr key={entry._id} className="border-b border-slate-900 text-slate-200">
                  <td className="py-4 pr-6">{formatDate(entry.createdAt)}</td>
                  <td className="py-4 pr-6">{entry.subject || "No subject"}</td>
                  <td className="py-4 pr-6">{entry.sender || "Unknown sender"}</td>
                  <td className="py-4 pr-6">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        entry.prediction === "Phishing"
                          ? "bg-threat/15 text-orange-100"
                          : "bg-emerald-400/15 text-emerald-100"
                      }`}
                    >
                      {entry.prediction}
                    </span>
                  </td>
                  <td className="py-4 pr-6">{entry.riskScore}%</td>
                  <td className="py-4 pr-6">{entry.suspiciousIndicators.slice(0, 2).join(", ") || "None"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-8 text-center text-slate-400">
                  No scans matched the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default HistoryTable;

