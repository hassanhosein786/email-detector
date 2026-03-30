import { FileText, LoaderCircle, Upload } from "lucide-react";
import { sampleEmails } from "../data/sampleEmails";

function AnalyzerForm({ form, onChange, onSubmit, loading, onSampleSelect }) {
  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-[2rem] border border-slate-800 bg-slate-900/70 p-6">
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-sky-400/10 p-3 text-sky-300">
          <FileText size={20} />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white">Analyze Suspicious Email</h2>
          <p className="text-sm text-slate-400">Paste raw email content or upload a `.txt` / `.eml` file.</p>
        </div>
      </div>

      <label className="space-y-2">
        <span className="text-sm text-slate-300">Subject</span>
        <input
          name="subject"
          value={form.subject}
          onChange={onChange}
          placeholder="Urgent: Verify your account"
          className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400"
        />
      </label>

      <label className="space-y-2">
        <span className="text-sm text-slate-300">Sender</span>
        <input
          name="sender"
          value={form.sender}
          onChange={onChange}
          placeholder="support@company.com"
          className="w-full rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-sky-400"
        />
      </label>

      <label className="block space-y-2">
        <span className="text-sm text-slate-300">Email Body</span>
        <textarea
          name="emailText"
          value={form.emailText}
          onChange={onChange}
          rows={12}
          placeholder="Paste the suspicious email content here..."
          className="w-full rounded-[1.5rem] border border-slate-700 bg-slate-950/80 px-4 py-4 text-sm leading-7 text-white outline-none transition focus:border-sky-400"
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <label className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-slate-700 px-4 py-3 text-sm text-slate-300 transition hover:border-slate-500">
          <Upload size={16} />
          Upload file
          <input type="file" name="file" accept=".txt,.eml" onChange={onChange} className="hidden" />
        </label>
        <div className="flex flex-wrap gap-2">
          {sampleEmails.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => onSampleSelect(sample)}
              className="rounded-full border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-sky-400 hover:text-white"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>

      {form.fileName ? <p className="text-sm text-emerald-300">Selected file: {form.fileName}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? <LoaderCircle size={18} className="animate-spin" /> : null}
        {loading ? "Analyzing..." : "Analyze Email"}
      </button>
    </form>
  );
}

export default AnalyzerForm;
