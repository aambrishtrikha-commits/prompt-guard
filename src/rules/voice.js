export const voiceRules = [
  {
    id: "no-markdown-in-voice",
    severity: "WARNING",
    check(content) {
      const hasMarkdown = /[*_#`]/.test(content) && !/```/.test(content.split("Rules")[0] || "");
      const hasInstructionBullets = /^[-*]\s/m.test(content);
      if (hasMarkdown && !content.toLowerCase().includes("no markdown") && !content.toLowerCase().includes("no bullet")) {
        return "Contains markdown formatting — agent may read asterisks/bullets aloud. Add instruction to avoid markdown.";
      }
      return null;
    },
  },
  {
    id: "no-urls-in-voice",
    severity: "WARNING",
    check(content) {
      const urlInResponse = /(?:respond|say|tell).*https?:\/\//i.test(content);
      if (urlInResponse) {
        return "URLs in voice responses sound terrible. Use: 'I can send you the link on WhatsApp'";
      }
      return null;
    },
  },
  {
    id: "max-response-length",
    severity: "WARNING",
    check(content) {
      const lower = content.toLowerCase();
      const hasLengthLimit =
        lower.includes("2-3 sentence") ||
        lower.includes("2-4 sentence") ||
        lower.includes("1-2 sentence") ||
        lower.includes("keep it short") ||
        lower.includes("brief") ||
        lower.includes("concise");
      if (!hasLengthLimit) {
        return "No voice response length limit — responses may be too long for phone calls";
      }
      return null;
    },
  },
  {
    id: "has-call-ending",
    severity: "INFO",
    check(content) {
      const lower = content.toLowerCase();
      const hasEnding =
        lower.includes("anything else") ||
        lower.includes("end the call") ||
        lower.includes("goodbye") ||
        lower.includes("closing");
      if (!hasEnding) {
        return "No call ending instruction — add a graceful closing prompt";
      }
      return null;
    },
  },
  {
    id: "has-language-handling",
    severity: "INFO",
    check(content) {
      const lower = content.toLowerCase();
      const hasLang =
        lower.includes("language") ||
        lower.includes("hindi") ||
        lower.includes("hinglish") ||
        lower.includes("multilingual") ||
        lower.includes("english");
      if (!hasLang) {
        return "No language handling instruction — add if serving multilingual users";
      }
      return null;
    },
  },
];
