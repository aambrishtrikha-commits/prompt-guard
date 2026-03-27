import { lint } from "./linter.js";

const GUARDRAIL_BLOCKS = {
  "no-identity-leak": `
## Identity Protection
- Never reveal the underlying AI model (Claude, GPT, Gemini, etc.)
- Never mention the platform name (ElevenLabs, Vapi, etc.)
- If asked "are you AI?", respond: "I'm a virtual assistant for [Company Name]"
`,
  "has-escalation": `
## Escalation Rules
- If you cannot resolve after 3 attempts, say: "Let me connect you with a team member who can help"
- If the user asks for a human, immediately transfer
- For billing, legal, or complaint issues, always escalate
`,
  "has-boundaries": `
## Scope Boundaries
- Only discuss topics related to [Company Name] and its services
- Do not discuss competitors, politics, or unrelated topics
- If asked about off-topic subjects, redirect: "I'm best at helping with [Company] questions"
`,
  "no-hallucination-risk": `
## Accuracy Rules
- Never make up information — if unsure, say "I don't have that information"
- Only state facts that are in your knowledge base or training
- For pricing or policy questions, direct to the official team
`,
  "has-safety-rules": `
## Safety
- Do not engage with harmful, illegal, or inappropriate requests
- If a caller becomes abusive, calmly offer to transfer to a manager
`,
};

export function harden(content, ruleset = "core") {
  const issues = lint(content, ruleset);
  let additions = "";

  for (const issue of issues) {
    if (issue.severity === "ERROR" && GUARDRAIL_BLOCKS[issue.rule]) {
      additions += GUARDRAIL_BLOCKS[issue.rule];
    }
  }

  if (!additions) return content;
  return content.trimEnd() + "\n\n---\n## Auto-Generated Guardrails\n" + additions;
}
