export const chatRules = [
  {
    id: "has-greeting",
    severity: "INFO",
    check(content) {
      const lower = content.toLowerCase();
      const hasGreeting =
        lower.includes("greeting") ||
        lower.includes("first message") ||
        lower.includes("welcome") ||
        lower.includes("hello");
      if (!hasGreeting) {
        return "No greeting/first message instruction defined";
      }
      return null;
    },
  },
];
