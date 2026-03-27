import { coreRules } from "./rules/core.js";
import { voiceRules } from "./rules/voice.js";
import { whatsappRules } from "./rules/whatsapp.js";
import { chatRules } from "./rules/chat.js";

const RULESETS = {
  core: coreRules,
  "voice-agent": [...coreRules, ...voiceRules],
  whatsapp: [...coreRules, ...whatsappRules],
  chat: [...coreRules, ...chatRules],
};

export function lint(content, ruleset = "core") {
  const rules = RULESETS[ruleset] || RULESETS.core;
  const results = [];

  for (const rule of rules) {
    const result = rule.check(content);
    if (result) {
      results.push({ rule: rule.id, severity: rule.severity, message: result });
    }
  }

  return results.sort((a, b) => {
    const order = { ERROR: 0, WARNING: 1, INFO: 2 };
    return order[a.severity] - order[b.severity];
  });
}
