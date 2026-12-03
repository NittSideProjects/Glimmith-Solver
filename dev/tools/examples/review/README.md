# Rule example review page

A private claude.ai page where the author reviews the rule examples: https://claude.ai/artifact/9vbKepLaGPbH38V6zDnTAB

Per rule (the 95 with an example, plus the rules that show as a step but have none yet): its number, title, current line and its
boards as the page draws them. The author marks each board Keep / Change / Remove with a note, writes a new line and a note, and
adds boards made in the solver (Export, then the file dropped on the card, with the step of the step view to show and whether it
adds a board or replaces one).

**Where his input is:** the page's database, collection `rules`, one document per rule key (`basic`, `fact:split-cut`, ...):
`{ text, note, boards: { "<board index from 0>": { v: "keep" | "change" | "remove", note } }, added: [ { id, puzzle (the export's
JSON text), step, mode: "add" | "<board number it replaces>", note, at } ], title, num, at }`. Read it with ArtifactData `list`,
collection `rules`. His boards go into `dev/tools/examples/curated.json` as `{ rec, step }` records, his lines into `lines.json`
(and through the rewrite list's usual path when they change page text).

**Refresh after the examples change** (a new release that rebuilds `RULE_EXAMPLES`):
1. `node capture.js <page.html> <number of rules with an example> cards.json` (Playwright: opens "Show all examples" and keeps each
   board's drawing with its colours inlined);
2. build `rules.json` from `cards.json`, `dev/build/rule_examples_V1.x.y.json` (keys in order) and `lines.json` (the rules without an
   example, only those with a step title in the page) as done for V1.1.1;
3. republish `index.html` with `rules.json` to the same URL (the database stays).
