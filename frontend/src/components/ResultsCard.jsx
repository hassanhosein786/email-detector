import { Download, ShieldAlert, ShieldCheck, TriangleAlert } from "lucide-react";
import HighlightedEmail from "./HighlightedEmail";
import { exportResultPdf } from "../lib/utils";

function ResultsCard({ result }) {
  if (!result) {
    return (
      <div className="rounded-[2rem] border border-dashed border-slate-700 bg-slate-900/40 p-6 text-slate-400">
        Run an analysis to see prediction details, indicators, and highlighted phrases.
      </div>
    );
  }

  const phishing = result.prediction === "Phishing";

  return (
    <div className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-900/70 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-3">
          <div
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${
              phishing ? "bg-threat/15 text-orange-200" : "bg-emerald-400/15 text-emerald-200"
            }`}
          >
            {phishing ? <ShieldAlert size={16} /> : <ShieldCheck size={16} />}
            {result.prediction}
          </div>
          <h2 className="text-2xl font-semibold text-white">Analysis Result</h2>
          <p className="max-w-2xl text-sm leading-7 text-slate-300">{result.explanation}</p>
        </div>
        <button
          type="button"
          onClick={() => exportResultPdf(result)}
          className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400"
        >
          <Download size={16} />
          Export PDF
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
          <p className="text-sm text-slate-400">Confidence</p>
          <p className="mt-3 text-3xl font-semibold text-white">{result.confidence}%</p>
        </div>
        <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
          <p className="text-sm text-slate-400">Risk Score</p>
          <p className="mt-3 text-3xl font-semibold text-white">{result.riskScore}%</p>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full rounded-full ${phishing ? "bg-threat" : "bg-emerald-400"}`}
              style={{ width: `${result.riskScore}%` }}
            />
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
        <div className="mb-4 flex items-center gap-2 text-white">
          <TriangleAlert size={18} className="text-orange-300" />
          <h3 className="text-lg font-semibold">Suspicious Indicators</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {result.suspiciousIndicators.length ? (
            result.suspiciousIndicators.map((indicator) => (
              <span
                key={indicator}
                className="rounded-full border border-orange-400/20 bg-orange-400/10 px-4 py-2 text-sm text-orange-100"
              >
                {indicator}
              </span>
            ))
          ) : (
            <p className="text-sm text-slate-400">No major heuristic indicators detected.</p>
          )}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
        <h3 className="mb-4 text-lg font-semibold text-white">Highlighted Email Content</h3>
        <HighlightedEmail text={result.emailText} phrases={result.highlightPhrases} />
      </div>
    </div>
  );
}

export default ResultsCard;

