#!/usr/bin/env node
// V1.1.1: the import reads what a puzzle's metadata says for the player's own puzzles too (a friend of the author imported a Wally
// puzzle he made with Fast import: Wally stayed off). Synthetic puzzle (fixtures/bare_puzzle), synthetic metadata files.
//   node tests/solver/test_importmeta_V1.1.1.js [page.html | import-core.js]      (default: the newest page, then the reference import core)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const arg = process.argv[2];
const load = f => {                                   // a page: its IMPORT CORE block as a module
  if(!f.endsWith('.html')) return require(path.resolve(f));
  const h = fs.readFileSync(f, 'utf8'), a = h.indexOf('  // ================= IMPORT CORE (pure'), b = h.indexOf('  // ================= END IMPORT CORE');
  const t = path.join(__dirname, '../../reference', '_importcore_' + process.pid + '.js');   // next to the cores it requires
  fs.writeFileSync(t, h.slice(a, b));
  try { return require(t); } finally { fs.unlinkSync(t); }
};
const targets = arg ? [arg] : [require('../../pagepath.js')(), path.join(__dirname, '../../reference/import-core.js')];
const puz = fs.readFileSync(path.join(__dirname, '../../fixtures/bare_puzzle'));
const enc = s => Buffer.from(s, 'utf8');
const meta = (hdr, name, desc, author) => { const parts = [Buffer.alloc(hdr)]; for(const s of [name, desc, author]){ const b = Buffer.concat([enc(s), Buffer.from([0])]); const l = Buffer.alloc(4); l.writeInt32LE(b.length); parts.push(l, b); } return new Uint8Array(Buffer.concat(parts)); };
const U = b => new Uint8Array(b);
let pass = 0, fail = 0, IC = null, name = ''; const check = (ok, what, info) => { if(ok) pass++; else { fail++; console.log('FAIL', name + ':', what, JSON.stringify(info)); } };
(async () => { for(const tg of targets){ IC = load(tg); name = path.basename(tg);
  // 1. made (no metadata) first, then the same puzzle downloaded with a Wally description
  let r = await IC.collectPuzzles([{ name: 'a/made/1/puzzle', bytes: U(puz) }, { name: 'b/downloaded/9/puzzle', bytes: U(puz) }, { name: 'b/downloaded/9/metadata', bytes: meta(20, 'My Wally', 'Special Rule: Wally - every piece is a path', 'me') }]);
  check(r.items.length === 1 && r.items[0].state.sizeRules.wally === true, 'duplicate passes Wally to the copy kept', r.items.map(i => [i.name, i.state.sizeRules.wally, i.assumedRules]));
  check(r.items[0].name === 'My Wally' && r.items[0].author === 'me', 'and its title / author', r.items[0].name);
  // 2. a metadata file with another header length
  r = await IC.collectPuzzles([{ name: 'made/2/puzzle', bytes: U(puz) }, { name: 'made/2/metadata', bytes: meta(32, 'Odd header', 'uses wally', 'x') }]);
  check(r.items[0].state.sizeRules.wally === true && r.items[0].name === 'Odd header', 'another header length reads', r.items.map(i => [i.name, i.state.sizeRules.wally]));
  // 3. unreadable layout: the rule is still found, nothing shown
  const junk = Buffer.concat([Buffer.from([1, 2, 3, 250, 251]), enc('Wally puzzle by someone'), Buffer.from([0, 7, 9])]);
  r = await IC.collectPuzzles([{ name: 'made/3/puzzle', bytes: U(puz) }, { name: 'made/3/metadata', bytes: U(junk) }]);
  check(r.items[0].state.sizeRules.wally === true && r.items[0].description === '' && r.items[0].name === '3', 'raw text: rule found, nothing shown', r.items.map(i => [i.name, i.description, i.state.sizeRules.wally]));
  // 4. the workshop layout as before
  r = await IC.collectPuzzles([{ name: '7/puzzle', bytes: U(puz) }, { name: '7/metadata', bytes: meta(20, 'Plain', 'no special rule', 'y') }]);
  check(r.items[0].name === 'Plain' && !r.items[0].state.sizeRules.wally && r.items[0].description === 'no special rule', 'workshop metadata as before', r.items[0]);
  // 5. downloaded first, made second: unchanged
  r = await IC.collectPuzzles([{ name: 'b/downloaded/9/puzzle', bytes: U(puz) }, { name: 'b/downloaded/9/metadata', bytes: meta(20, 'W', 'Wally', 'me') }, { name: 'c/made/1/puzzle', bytes: U(puz) }]);
  check(r.items.length === 1 && r.items[0].state.sizeRules.wally === true && r.items[0].name === 'W', 'downloaded first', r.items.map(i => [i.name, i.state.sizeRules.wally]));
  }
  console.log(`import metadata V1.1.1: ${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
