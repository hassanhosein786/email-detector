const RULES = [
  {
    label: "Urgency / pressure",
    weight: 14,
    patterns: [/\burgent\b/i, /\bimmediately\b/i, /\bwithin \d+ (minutes|hours)\b/i, /\bact now\b/i, /\btoday\b/i]
  },
  {
    label: "Credential request",
    weight: 18,
    patterns: [/\bpassword\b/i, /\blogin\b/i, /\bverify your account\b/i, /\bconfirm your credentials\b/i]
  },
  {
    label: "Financial request",
    weight: 16,
    patterns: [/\bgift card\b/i, /\bpayment\b/i, /\bwire transfer\b/i, /\bbank\b/i, /\binvoice\b/i]
  },
  {
    label: "Threat / intimidation",
    weight: 14,
    patterns: [/\bsuspend(ed|ing)?\b/i, /\bterminated?\b/i, /\bpenalty\b/i, /\blegal action\b/i, /\bfinal warning\b/i]
  },
  {
    label: "Personal info request",
    weight: 16,
    patterns: [/\bsocial security\b/i, /\bssn\b/i, /\bpersonal information\b/i, /\bdate of birth\b/i]
  },
  {
    label: "Suspicious link",
    weight: 18,
    patterns: [/https?:\/\/[^\s]+/i, /\bbit\.ly\b/i, /\btinyurl\b/i]
  }
];

const BRAND_NAMES = ["microsoft", "paypal", "amazon", "apple", "google", "bank", "office365", "outlook"];

function normalizeText(subject = "", sender = "", emailText = "") {
  return [subject, sender, emailText].filter(Boolean).join(" ");
}

function extractSenderDomain(sender = "") {
  const match = sender.match(/@([A-Za-z0-9.-]+\.[A-Za-z]{2,})/);
  return match ? match[1].toLowerCase() : "";
}

export function detectIndicators({ subject, sender, emailText }) {
  const combinedText = normalizeText(subject, sender, emailText);
  const indicators = [];
  const phrases = new Set();
  let totalWeight = 0;

  for (const rule of RULES) {
    const matched = rule.patterns
      .map((pattern) => combinedText.match(pattern)?.[0])
      .filter(Boolean);

    if (matched.length) {
      indicators.push(rule.label);
      matched.forEach((value) => phrases.add(value));
      totalWeight += rule.weight;
    }
  }

  const senderDomain = extractSenderDomain(sender);
  const brandMention = BRAND_NAMES.find((brand) => combinedText.toLowerCase().includes(brand));
  if (brandMention && senderDomain && !senderDomain.includes(brandMention.replace("office365", "microsoft"))) {
    indicators.push("Possible sender spoofing");
    phrases.add(senderDomain);
    totalWeight += 12;
  }

  const uniqueIndicators = [...new Set(indicators)];
  const heuristicScore = Math.min(100, totalWeight);

  return {
    indicators: uniqueIndicators,
    heuristicScore,
    highlightPhrases: [...phrases].slice(0, 12)
  };
}

export function buildExplanation({ prediction, riskScore, mlProbability, suspiciousIndicators, topTerms }) {
  const indicatorText = suspiciousIndicators.length
    ? `It triggered ${suspiciousIndicators.join(", ").toLowerCase()} signals`
    : "It did not trigger major phishing heuristics";
  const termText = topTerms.length ? ` and the model focused on terms such as ${topTerms.join(", ")}` : "";

  return `${indicatorText}${termText}. The combined engine assigned a ${riskScore}% risk score with ${Math.round(
    mlProbability * 100
  )}% phishing confidence, so the message was classified as ${prediction.toLowerCase()}.`;
}

export function blendRiskScore({ mlProbability, heuristicScore }) {
  return Math.min(100, Math.round(mlProbability * 60 + heuristicScore * 0.4));
}

