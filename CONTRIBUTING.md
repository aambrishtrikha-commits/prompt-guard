# Contributing

## Adding Rules
1. Create or edit a rule file in `src/rules/`
2. Each rule needs: id, severity (ERROR/WARNING/INFO), check function
3. check() returns a message string if the rule fails, null if it passes
4. Add to the appropriate ruleset in `src/linter.js`

## Adding Guardrail Blocks
1. Edit `src/hardener.js`
2. Add a template block in GUARDRAIL_BLOCKS keyed by rule ID
3. Block should be generic enough for any agent type

## Testing
Run `node tests/run.js` to verify rules work correctly.
