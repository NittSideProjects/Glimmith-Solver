# The rewrite list (copy)

Every text the page shows, one file per part of the page, with the author's own wording. **The author writes his answers on the
rewrite page, https://claude.ai/artifact/8zkhz8jRG1qYJM5ET2k6e2 (private), not here.** These files are a copy of that page that
Claude refreshes whenever it works on texts (`dev/tools/rewrites/repo.js`, see `dev/tools/rewrites/README.md`): they keep the
answers in the repository and give the count below. A change made by hand in these files is lost at the next refresh.

**Left before V1.2: 256** (254 to write, 2 to check again, 0 notes for Claude, 0 written but not on the page yet).
Done: 756 of 1012. The rewrite page lists fewer: it leaves out the notes for Claude.

| Part of the page | To write | To check again | Notes | To put on the page | Done |
|---|---|---|---|---|---|
| [Top of the page](01-top.md) | 10 | 0 | 0 | 0 | 13 |
| [Credits window](02-credits.md) | 0 | 0 | 0 | 0 | 4 |
| [Puzzle list, import and export](03-library.md) | 0 | 0 | 0 | 0 | 114 |
| [Grid size, tools and key](04-grid.md) | 11 | 0 | 0 | 0 | 29 |
| [Shape editor, Shape Bank and Omits](05-shapes.md) | 0 | 0 | 0 | 0 | 19 |
| [Rules](06-rules.md) | 0 | 0 | 0 | 0 | 42 |
| [Solver](07-solver.md) | 5 | 1 | 0 | 0 | 44 |
| [Step-by-step reasoning](08-steps.md) | 26 | 1 | 0 | 0 | 264 |
| [Why something is impossible](09-why.md) | 11 | 0 | 0 | 0 | 107 |
| [Rule explanations (bottom of the page)](10-footer.md) | 0 | 0 | 0 | 0 | 112 |
| [Custom rules button](11-custom.md) | 0 | 0 | 0 | 0 | 3 |
| [Rule examples and Show cases](12-examples.md) | 137 | 0 | 0 | 0 | 2 |
| [Other messages](13-other.md) | 54 | 0 | 0 | 0 | 3 |

## How to read an entry

```
### T0123
- what: where the text shows
- now: the text on the page today
- new: the author's answer
```

- `- new:` empty = not answered yet; `=` = keep the text as it is (or the text is already the author's own wording).
- Anything with `[..]` in it is a note for Claude ("[remove this]", "[where is this shown?]"): it is never put on the page.
- `{1}`, `{2}` are values the page fills in (a number, a name).
- A `- was:` line means the page text changed after the answer was written (`was` is the old text): the rewrite page shows that
  text again as changed.
