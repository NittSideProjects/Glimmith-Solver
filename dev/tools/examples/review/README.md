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
2. build `rules.json` (its `text`: the step view's text for each rule, `node steptext.js <page.html> rules.json
   <rule_examples json> texts.json`) from `cards.json`, `dev/build/rule_examples_V1.x.y.json` (keys in order) and `lines.json` (the rules without an
   example, only those with a step title in the page) as done for V1.1.1;
3. republish `index.html` with `rules.json` to the same URL (the database stays).

**A new rule in the solver** (every time, even with no board yet): read the live `rules.json` (Artifact `read`, `path: "rules.json"`),
add `{ key, num: null, title, text, boards: [] }` before the `fact:` entries, republish `index.html` with it. First done for
`half-turn` ("Turned copies", core v149, V1.1.10).

## The rule order (side panel)

The author sorts every rule, first tried at the top; the solver is to use that order. Saved in the page's database, collection
`order`, document `main`: `{ keys: [rule keys, first tried first], locked: [the rules he has placed], at }`. The panel starts in the
order of the examples (rule numbers, then the rules with no example yet), since he places each rule as he reviews its example.
A lock is only his "done" mark: a locked rule still moves, and rules go above or between locked ones.

Every change on the page saves itself (a click at once, typing 700 ms after the last key; the order 500 ms after a move). Only a
board added from the solver still needs its step and the "Save this board" button. A card keeps the author's edit while it is on its
way (or while he types) and otherwise takes what the database holds.

To use his order in the solver: as core v134 did (`dev/build/patch_core134.py`), each block's place is the mean rank of the rules
it decides, weighted by how often it decides each (`opts.blockStats`); the fail-only checks and the trivial walls / links stay first,
and far joins stay held back (core v146). His earlier pairwise answers (the deleted "Glimmith Rule Order" page, 26 Nov 2026) are in
`dev/tools/rule_order/answers_2026-11-26.json`.
