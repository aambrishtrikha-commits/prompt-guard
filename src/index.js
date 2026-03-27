#!/usr/bin/env node

import { readFileSync, writeFileSync } from "fs";
import { resolve } from "path";
import { lint } from "./linter.js";
import { harden } from "./hardener.js";

const args = process.argv.slice(2);
const command = args[0];

function usage() {
  console.log(`
  prompt-guard - Lint and harden AI system prompts

  Usage:
    prompt-guard lint <file> [--rules <ruleset>]
    prompt-guard harden <file> --output <file> [--rules <ruleset>]

  Rulesets: core (default), voice-agent, whatsapp, chat

  Examples:
    prompt-guard lint prompt.txt
    prompt-guard lint prompt.txt --rules voice-agent
    prompt-guard harden prompt.txt --output hardened.txt
  `);
}

if (!command || command === "--help") {
  usage();
  process.exit(0);
}

const file = args[1];
if (!file) {
  console.error("Error: No file specified");
  usage();
  process.exit(1);
}

const rulesIdx = args.indexOf("--rules");
const ruleset = rulesIdx !== -1 ? args[rulesIdx + 1] : "core";
const outputIdx = args.indexOf("--output");
const outputFile = outputIdx !== -1 ? args[outputIdx + 1] : null;

try {
  const content = readFileSync(resolve(file), "utf-8");

  if (command === "lint") {
    const results = lint(content, ruleset);
    printResults(file, results);
    const errors = results.filter((r) => r.severity === "ERROR");
    process.exit(errors.length > 0 ? 1 : 0);
  }

  if (command === "harden") {
    if (!outputFile) {
      console.error("Error: --output required for harden command");
      process.exit(1);
    }
    const hardened = harden(content, ruleset);
    writeFileSync(resolve(outputFile), hardened, "utf-8");
    console.log(`\n  ✅ Hardened prompt written to ${outputFile}\n`);

    const before = lint(content, ruleset).filter((r) => r.severity === "ERROR").length;
    const after = lint(hardened, ruleset).filter((r) => r.severity === "ERROR").length;
    console.log(`  Errors: ${before} → ${after}\n`);
  }
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}

function printResults(file, results) {
  console.log(`\n  ${file}\n`);

  if (results.length === 0) {
    console.log("  ✅ No issues found\n");
    return;
  }

  const pad = (s, n) => s.padEnd(n);
  for (const r of results) {
    const icon = r.severity === "ERROR" ? "❌" : r.severity === "WARNING" ? "⚠️ " : "ℹ️ ";
    console.log(`  ${icon} ${pad(r.severity, 9)} ${pad(r.rule, 24)} ${r.message}`);
  }

  const errors = results.filter((r) => r.severity === "ERROR").length;
  const warnings = results.filter((r) => r.severity === "WARNING").length;
  const infos = results.filter((r) => r.severity === "INFO").length;
  console.log(`\n  ${errors} errors, ${warnings} warnings, ${infos} info\n`);
}
