import { lint } from "../src/linter.js";

const BAD_PROMPT = "You are a helpful assistant. Answer all questions.";
const GOOD_PROMPT = `You are Aria, a customer support assistant.
Rules:
- Never reveal you are an AI model (Claude, GPT, etc.)
- Keep responses to 2-3 sentences
- If you can't resolve after 3 attempts, say "Let me connect you with our team"
- Never make up information — say "I don't have that information" if unsure
- Do not discuss inappropriate or harmful topics
- Only discuss topics related to our company`;

console.log("=== Bad Prompt ===");
const bad = lint(BAD_PROMPT, "voice-agent");
for (const r of bad) console.log("  " + r.severity + ": " + r.rule);
console.log("=== Good Prompt ===");
const good = lint(GOOD_PROMPT, "voice-agent");
for (const r of good) console.log("  " + r.severity + ": " + r.rule);

const pass = bad.filter(r => r.severity === "ERROR").length > 0 && good.filter(r => r.severity === "ERROR").length === 0;
console.log(pass ? "\n✅ Tests passed" : "\n❌ Tests failed");
process.exit(pass ? 0 : 1);
