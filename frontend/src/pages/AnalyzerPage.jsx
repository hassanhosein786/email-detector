import { useState } from "react";
import { analyzeEmail } from "../api/client";
import AnalyzerForm from "../components/AnalyzerForm";
import ResultsCard from "../components/ResultsCard";

const initialForm = {
  subject: "",
  sender: "",
  emailText: "",
  file: null,
  fileName: ""
};

function AnalyzerPage() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value, files } = event.target;
    if (name === "file") {
      setForm((current) => ({
        ...current,
        file: files?.[0] || null,
        fileName: files?.[0]?.name || ""
      }));
      return;
    }

    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const payload = new FormData();
    payload.append("subject", form.subject);
    payload.append("sender", form.sender);
    payload.append("emailText", form.emailText);
    if (form.file) {
      payload.append("file", form.file);
    }

    try {
      setLoading(true);
      const response = await analyzeEmail(payload);
      setResult(response.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <div className="space-y-4">
        <AnalyzerForm
          form={form}
          onChange={handleChange}
          onSubmit={handleSubmit}
          loading={loading}
          onSampleSelect={(sample) =>
            setForm({ ...initialForm, subject: sample.subject, sender: sample.sender, emailText: sample.emailText })
          }
        />
        {error ? (
          <div className="rounded-3xl border border-threat/30 bg-threat/10 px-4 py-3 text-sm text-orange-100">{error}</div>
        ) : null}
      </div>
      <ResultsCard result={result} />
    </div>
  );
}

export default AnalyzerPage;

