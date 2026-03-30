function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function HighlightedEmail({ text, phrases = [] }) {
  if (!text) {
    return <p className="text-sm text-slate-400">No email text available.</p>;
  }

  const filtered = phrases.filter(Boolean).sort((a, b) => b.length - a.length);
  if (!filtered.length) {
    return <p className="whitespace-pre-wrap text-sm leading-7 text-slate-200">{text}</p>;
  }

  const matcher = new RegExp(`(${filtered.map((phrase) => escapeRegExp(phrase)).join("|")})`, "gi");
  const parts = text.split(matcher);

  return (
    <p className="whitespace-pre-wrap text-sm leading-7 text-slate-200">
      {parts.map((part, index) => {
        const matched = filtered.some((phrase) => phrase.toLowerCase() === part.toLowerCase());
        return matched ? (
          <mark key={`${part}-${index}`} className="rounded bg-threat/20 px-1 text-orange-100">
            {part}
          </mark>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        );
      })}
    </p>
  );
}

export default HighlightedEmail;

