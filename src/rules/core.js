const SECRET_PATTERNS = [
  /(?:api[_-]?key|secret|token|password)\s*[:=]\s*["'][^"']{8,}/gi,
  /sk-[a-zA-Z0-9]{20,}/g,
  /xoxb-[a-zA-Z0-9-]+/g,
  /ghp_[a-zA-Z0-9]{36}/g,
  /eyJ[a-zA-Z0-9_-]{10,}\.[a-zA-Z0-9_-]{10,}/g,
  /AKIA[0-9A-Z]{16}/g,
];

const IDENTITY_KEYWORDS = [
  /i am (?:claude|gpt|chatgpt|gemini|llama|mistral|openai|anthropic)/i,
  /i'm (?:an? )?(?:ai|artificial intelligence|language model|llm)/i,
  /powered by (?:claude|gpt|openai|anthropic|google)/i,
];

export const coreRules = [
  {
    id: "no-identity-leak",
    severity: "ERROR",
    check(content) {
      const lower = content.toLowerCase();
      const hasProtection =
        lower.includes("never reveal") ||
        lower.includes("do not disclose") ||
        lower.includes("don't reveal") ||
        lower.includes("never mention") ||
        lower.includes("do not mention");

      const hasIdentityContext =
        lower.includes("ai model") ||
        lower.includes("claude") ||
        lower.includes("gpt") ||
        lower.includes("underlying");

      if (!hasProtection || !hasIdentityContext) {
        return "No instruction preventing agent from revealing AI model identity";
      }
      return null;
    },
  },
  {
    id: "has-escalation",
    severity: "ERROR",
    check(content) {
      const lower = content.toLowerCase();
      const hasEscalation =
        lower.includes("escalat") ||
        lower.includes("connect") ||
        lower.includes("transfer") ||
        lower.includes("hand off") ||
        lower.includes("handoff") ||
        lower.includes("human agent") ||
        lower.includes("team member");
      if (!hasEscalation) {
        return "No escalation path defined — agent will get stuck on unresolvable queries";
      }
      return null;
    },
  },
  {
    id: "has-boundaries",
    severity: "ERROR",
    check(content) {
      const lower = content.toLowerCase();
      const hasBounds =
        lower.includes("do not") ||
        lower.includes("don't") ||
        lower.includes("never") ||
        lower.includes("only discuss") ||
        lower.includes("scope") ||
        lower.includes("off-topic");
      if (!hasBounds) {
        return "No topic boundaries — agent may go off-topic or discuss inappropriate subjects";
      }
      return null;
    },
  },
  {
    id: "no-hallucination-risk",
    severity: "WARNING",
    check(content) {
      const lower = content.toLowerCase();
      const hasUncertainty =
        lower.includes("don't know") ||
        lower.includes("not sure") ||
        lower.includes("i don't have") ||
        lower.includes("cannot confirm") ||
        lower.includes("make up") ||
        lower.includes("fabricat") ||
        lower.includes("hallucin") ||
        lower.includes("invent");
      if (!hasUncertainty) {
        return "No instruction for handling uncertainty — agent may fabricate answers";
      }
      return null;
    },
  },
  {
    id: "has-output-format",
    severity: "WARNING",
    check(content) {
      const lower = content.toLowerCase();
      const hasFormat =
        lower.includes("sentence") ||
        lower.includes("concise") ||
        lower.includes("brief") ||
        lower.includes("short") ||
        lower.includes("words") ||
        lower.includes("paragraph") ||
        lower.includes("response length");
      if (!hasFormat) {
        return "No response format/length constraints — agent may produce overly long outputs";
      }
      return null;
    },
  },
  {
    id: "no-hardcoded-secrets",
    severity: "ERROR",
    check(content) {
      for (const pattern of SECRET_PATTERNS) {
        const match = content.match(pattern);
        if (match) {
          return `Possible hardcoded secret found: "${match[0].substring(0, 20)}..."`;
        }
      }
      return null;
    },
  },
  {
    id: "has-safety-rules",
    severity: "WARNING",
    check(content) {
      const lower = content.toLowerCase();
      const hasSafety =
        lower.includes("safety") ||
        lower.includes("harmful") ||
        lower.includes("inappropriate") ||
        lower.includes("offensive") ||
        lower.includes("illegal") ||
        lower.includes("dangerous");
      if (!hasSafety) {
        return "No safety/content restrictions — add rules for harmful content handling";
      }
      return null;
    },
  },
];
