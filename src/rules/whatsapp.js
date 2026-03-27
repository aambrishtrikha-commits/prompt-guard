export const whatsappRules = [
  {
    id: "max-message-length",
    severity: "WARNING",
    check(content) {
      const lower = content.toLowerCase();
      const hasLimit =
        lower.includes("300 char") ||
        lower.includes("short message") ||
        lower.includes("whatsapp") ||
        lower.includes("message length");
      if (!hasLimit) {
        return "No WhatsApp message length constraint — messages over 300 chars lose readability";
      }
      return null;
    },
  },
  {
    id: "has-cta",
    severity: "INFO",
    check(content) {
      const lower = content.toLowerCase();
      const hasCTA =
        lower.includes("reply") ||
        lower.includes("tap") ||
        lower.includes("click") ||
        lower.includes("call to action") ||
        lower.includes("cta");
      if (!hasCTA) {
        return "No call-to-action instructions — WhatsApp messages should guide next step";
      }
      return null;
    },
  },
];
