# Prompt Guard

A linter and hardener for AI system prompts. Catches security gaps, missing guardrails, hallucination risks, and structural issues before deployment.

Built for teams shipping AI agents (voice, chat, WhatsApp) who need production-safe prompts — not just prompts that work in demos.

## Why

Most system prompts fail in production because they:
- Have no escalation rules (agent gets stuck)
- Allow identity leakage (reveals "I'm Claude" or "I'm GPT")
- Lack boundary definitions (agent goes off-topic)
- Miss edge cases (empty input, adversarial queries, language switching)
- Have no output format constraints (walls of text in voice agents)

Prompt Guard catches these before your agent goes live.

## Quick Start

```bash
npm install -g prompt-guard

# Lint a system prompt
prompt-guard lint prompt.txt

# Lint with specific ruleset
prompt-guard lint prompt.txt --rules voice-agent

# Harden a prompt (auto-fix common issues)
prompt-guard harden prompt.txt --output hardened-prompt.txt

# Generate a prompt from template
prompt-guard generate --template customer-support --output prompt.txt
```

## Rules

### Core Rules (always checked)

| Rule | What It Catches |
|------|----------------|
| `no-identity-leak` | Prompt allows agent to reveal AI model name |
| `has-escalation` | No escalation path when agent can't resolve |
| `has-boundaries` | No topic/scope limitations defined |
| `no-hallucination-risk` | No instruction to say "I don't know" when uncertain |
| `has-output-format` | No response length/format constraints |
| `no-hardcoded-secrets` | API keys, tokens, passwords in prompt text |
| `no-competitor-reveal` | Agent could discuss competitor products |
| `has-safety-rules` | Missing safety/content restrictions |

### Voice Agent Rules (--rules voice-agent)

| Rule | What It Catches |
|------|----------------|
| `no-markdown-in-voice` | Markdown/bullets that get read aloud |
| `no-urls-in-voice` | URLs that sound terrible when spoken |
| `max-response-length` | Responses too long for voice (>4 sentences) |
| `has-call-ending` | No graceful call ending instruction |
| `has-language-handling` | No instruction for multilingual callers |

### WhatsApp Rules (--rules whatsapp)

| Rule | What It Catches |
|------|----------------|
| `max-message-length` | Messages exceed WhatsApp readability (~300 chars) |
| `has-cta` | No call-to-action in responses |
| `no-complex-formatting` | Formatting that breaks in WhatsApp |

### Chat Widget Rules (--rules chat)

| Rule | What It Catches |
|------|----------------|
| `has-suggestion-chips` | No quick reply suggestions defined |
| `has-greeting` | No first message / greeting instruction |

## Severity Levels

- **ERROR**: Will cause production failures (must fix)
- **WARNING**: Risk of poor UX or edge case failures (should fix)
- **INFO**: Optimization suggestions (nice to have)

## Example Output

```
$ prompt-guard lint my-agent-prompt.txt --rules voice-agent

  my-agent-prompt.txt

  ERROR   no-identity-leak      No instruction preventing AI model disclosure
  ERROR   has-escalation        No escalation path defined for unresolvable queries
  WARNING no-markdown-in-voice  Found bullet points — these will be read aloud
  WARNING max-response-length   No response length limit — voice responses may be too long
  INFO    has-language-handling  No multilingual instruction — add if serving diverse users

  2 errors, 2 warnings, 1 info

  Run `prompt-guard harden my-agent-prompt.txt` to auto-fix errors
```

## Harden Mode

Auto-injects missing guardrails:

```bash
prompt-guard harden prompt.txt --output hardened.txt --rules voice-agent
```

Adds:
- Identity protection block
- Escalation rules
- Response format constraints
- Safety boundaries
- Language handling (if mode requires it)

Does NOT modify your existing prompt content — only appends missing guardrails.

## Custom Rules

Create `.prompt-guard.json` in your project:

```json
{
  "rules": {
    "no-identity-leak": "error",
    "has-escalation": "error",
    "max-response-length": "warning",
    "has-language-handling": "off"
  },
  "custom": [
    {
      "id": "no-pricing",
      "pattern": "price|cost|\\$|₹|fee",
      "severity": "warning",
      "message": "Prompt discusses pricing — agents should route pricing questions to sales"
    }
  ]
}
```

## Architecture

```
prompt-guard/
├── src/
│   ├── index.js          # CLI entry point
│   ├── linter.js         # Core linting engine
│   ├── hardener.js       # Auto-fix engine
│   └── rules/            # Rule implementations
│       ├── core.js
│       ├── voice.js
│       ├── whatsapp.js
│       └── chat.js
├── rules/                # Rule documentation
├── tests/                # Test prompts
└── examples/             # Example prompts
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT

## Author

Built by [Ankit Ambrish Trikha](https://github.com/aambrishtrikha-commits) from patterns hardening 50+ production agent prompts.
