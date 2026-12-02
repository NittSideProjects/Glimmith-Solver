#!/usr/bin/env python3
"""Import core, V1.1.1: a custom rule named in a puzzle's description is found for the player's own puzzles too (the author's friend
imported a Wally puzzle he made with Fast import, and Wally was not switched on).

1. parseMetadata: the workshop's "metadata" file has 20 header bytes, then name, description and author. A metadata file with
   another header length is read too (the first offset where the three strings read cleanly), and a file that reads no way at
   all still gives its readable text, used only to look for the rule names (never shown as a title or description).
2. The same puzzle twice in one import (made and downloaded, or two folders): the copy skipped as a duplicate passes its title,
   author, description and the rules its description names to the copy kept, when that copy has none of its own.
Used by patch_ui_V1.1.1.py (the page) and on its own for the reference import core:
  python3 patch_import_V1.1.1.py dev/reference/import-core.js     (patches it in place)"""
import sys, re

def rep(src, old, new, what):
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    return src.replace(old, new)

def patch(src, ind):
    ad = lambda t: ''.join(ind + l if l.strip() else l for l in t.splitlines(True))
    src = rep(src, ad("""function parseMetadata(u8){
  try{
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    let off = 20;
    const str = () => {
      const len = dv.getInt32(off, true); off += 4;
      const n = len < 0 ? -len * 2 : len;
      if(n < 0 || off + n > u8.byteLength) throw new Error('bad metadata');
      const bytes = u8.subarray(off, off + n); off += n;
      return new TextDecoder(len < 0 ? 'utf-16le' : 'utf-8').decode(bytes).replace(/\\0+$/, '');
    };
    const name = str(), description = str(), author = str();
    return { name, description, author };
  } catch(e){ return null; }
}
"""), ad("""function parseMetadata(u8){
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  const readAt = start => {                          // name, description, author from byte `start` (null when they do not read cleanly)
    try{
      let off = start;
      const str = () => {
        const len = dv.getInt32(off, true); off += 4;
        const n = len < 0 ? -len * 2 : len;
        if(n < 0 || n > 200000 || off + n > u8.byteLength) throw new Error('bad metadata');
        const bytes = u8.subarray(off, off + n); off += n;
        const t = new TextDecoder(len < 0 ? 'utf-16le' : 'utf-8', { fatal: true }).decode(bytes).replace(/\\0+$/, '');
        if(/[\\0-\\x08\\x0e-\\x1f]/.test(t)) throw new Error('bad metadata');
        return t;
      };
      const name = str(), description = str(), author = str();
      return { name, description, author, rest: u8.byteLength - off };
    } catch(e){ return null; }
  };
  const clean = m => m && ({ name: m.name, description: m.description, author: m.author });
  const first = readAt(20);                          // the workshop's layout: 20 header bytes
  if(first && (first.name || first.description)) return clean(first);
  // V1.1.1: another header: the first offset where a title and the two other strings read, ending near the end of the file
  for(let o = 0; o + 12 <= u8.byteLength && o <= 256; o++){ if(o === 20) continue; const m = readAt(o); if(m && m.name.trim() && m.rest <= 64) return clean(m); }
  if(first) return clean(first);
  // V1.1.1: no layout reads: the readable text, only to look for the rules it names (raw: never shown)
  const t8 = new TextDecoder('latin1').decode(u8), t16 = new TextDecoder('utf-16le').decode(u8.subarray(0, u8.byteLength - u8.byteLength % 2));
  const txt = (t8 + ' ' + t16).replace(/[^\\x20-\\x7e\\u00a0-\\u024f]+/g, ' ').trim();
  return txt ? { name: '', description: txt, author: '', raw: true } : null;
}
"""), 'parseMetadata')
    m = re.search(re.escape(ind) + r"    if\(seen\.has\(sig\)\)\{ problems\.push\(\{ source: label, message: (.+?), duplicate: true \}\); continue; \}\n"
                  + re.escape(ind) + r"    seen\.add\(sig\);\n"
                  + re.escape(ind) + r"    const mf = metaByDir\.get\(f\.container \+ '\|' \+ dirOf\(f\.path\)\);\n"
                  + re.escape(ind) + r"    let meta = null;\n"
                  + re.escape(ind) + r"    if\(mf\)\{ try\{ meta = parseMetadata\(await mf\.getBytes\(\)\); \} catch\(e\)\{ meta = null; \} \}\n", src)
    if not m or len(re.findall(r"if\(seen\.has\(sig\)\)", src)) != 1: raise SystemExit('duplicate')
    msg = m.group(1)
    src = src[:m.start()] + ad(f"""    const mf = metaByDir.get(f.container + '|' + dirOf(f.path));
    let meta = null;
    if(mf){{ try{{ meta = parseMetadata(await mf.getBytes()); }} catch(e){{ meta = null; }} }}
    if(seen.has(sig)){{
      const kept = items.find(it => it.sig === sig);                 // V1.1.1: the copy kept takes what this one says about itself
      if(kept && meta) addMeta(kept, meta);
      problems.push({{ source: label, message: {msg}, duplicate: true }}); continue;
    }}
    seen.add(sig);
""") + src[m.end():]
    src = rep(src, ad("""    const assumedRules = [];
    if(meta){
      const txt = (meta.name || '') + ' ' + (meta.description || '');
      for(const [key, label, re] of IMPORT_TEXT_RULES) if(re.test(txt) && !parsed.state.sizeRules[key]){ parsed.state.sizeRules = Object.assign({}, parsed.state.sizeRules, { [key]: true }); assumedRules.push(label); }
    }
    items.push({ name: (meta && meta.name) || fallback, author: (meta && meta.author) || '', description: (meta && meta.description) || '', assumedRules,
                 folder, source: label, sig, difficulty: parsed.difficulty, w: parsed.w, h: parsed.h,
                 state: parsed.state, solutionWalls: parsed.solutionWalls, warnings: parsed.warnings });
"""), ad("""    const item = { name: fallback, author: '', description: '', assumedRules: [],
                 folder, source: label, sig, difficulty: parsed.difficulty, w: parsed.w, h: parsed.h,
                 state: parsed.state, solutionWalls: parsed.solutionWalls, warnings: parsed.warnings };
    if(meta) addMeta(item, meta);
    items.push(item);
"""), 'item')
    src = rep(src, ad("""  async function collectPuzzles(inputs){
""").replace(ind + '  async', ind + 'async'), ad("""  async function collectPuzzles(inputs){
""").replace(ind + '  async', ind + 'async') + ad("""  // V1.1.1: what a metadata file says about a puzzle: its title, author, description, and the rules the text names
  const named = new Set();                           // the items whose title came from a metadata file
  const addMeta = (it, meta) => {
    if(!meta.raw){
      if(meta.name && !named.has(it)){ it.name = meta.name; named.add(it); }
      if(meta.author && !it.author) it.author = meta.author;
      if(meta.description && !it.description) it.description = meta.description;
    }
    const txt = (meta.name || '') + ' ' + (meta.description || '');
    for(const [key, label, re] of IMPORT_TEXT_RULES) if(re.test(txt) && !it.state.sizeRules[key]){ it.state.sizeRules = Object.assign({}, it.state.sizeRules, { [key]: true }); it.assumedRules.push(label); }
  };
"""), 'addMeta')
    return src

if __name__ == '__main__':
    p = sys.argv[1]; s = open(p, encoding='utf8').read()
    open(p, 'w', encoding='utf8').write(patch(s, '')); print('ok', p)
