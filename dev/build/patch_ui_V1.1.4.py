#!/usr/bin/env python3
"""Page V1.1.3 -> V1.1.4: autosave works in a browser. The page saved through window.storage (get / set of text by key), which
only existed where the page was first made; in a browser there was none: "Autosave unavailable", and a reload lost the puzzle list
and every change. Now, when the page finds no window.storage, it makes one on the browser's own storage: IndexedDB (room for large
imports), else localStorage, else none (a private window that refuses both: autosave stays unavailable as before). What is saved and
loaded is unchanged: the puzzle list with each puzzle's state, the puzzle open last, the shape editor, the solve marks. A save that
fails (storage full) shows "Autosave unavailable" (doSave already did). The undo history is not saved (the author: overkill).
Saved data belongs to one browser and one page address (the public page and a copy opened from disk keep separate lists).
No solver change (core v147). Usage: python3 patch_ui_V1.1.4.py glimmith_solver_V1.1.3.html glimmith_solver_V1.1.4.html"""
import sys
src = open(sys.argv[1], encoding='utf8').read()

def rep(old, new, what):
    global src
    c = src.count(old)
    if c != 1: raise SystemExit(f'{what}: anchor found {c} times')
    src = src.replace(old, new)

rep("""  async function loadState(){""", """  // V1.1.4: the browser's own storage behind the window.storage interface the page uses (get / set / delete / list, values are text)
  async function browserStorage(){
    const wrap = (get, set, del, keys) => ({
      get: async k => { const v = await get(k); return v == null ? null : { key: k, value: v }; },
      set: async (k, v) => { await set(k, v); return { key: k, value: v }; },
      delete: async k => { await del(k); return { key: k, deleted: true }; },
      list: async () => ({ keys: await keys() })
    });
    try{
      if(!window.indexedDB) throw new Error('no IndexedDB');
      const db = await new Promise((res, rej) => {
        const r = indexedDB.open('glimmith-solver', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); r.onblocked = () => rej(new Error('blocked'));
      });
      const run = (mode, fn) => new Promise((res, rej) => {
        const t = db.transaction('kv', mode), q = fn(t.objectStore('kv'));
        t.oncomplete = () => res(q.result); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('aborted'));
      });
      await run('readonly', s => s.count());                        // it opens and reads: use it
      return wrap(k => run('readonly', s => s.get(k)), (k, v) => run('readwrite', s => s.put(v, k)),
                  k => run('readwrite', s => s.delete(k)), () => run('readonly', s => s.getAllKeys()));
    } catch(e){}
    try{
      const ls = window.localStorage, probe = 'glimmith:probe';
      ls.setItem(probe, '1'); ls.removeItem(probe);
      return wrap(async k => ls.getItem(k), async (k, v) => ls.setItem(k, v), async k => ls.removeItem(k),
                  async () => Object.keys(ls).filter(k => k.startsWith('glimmith:')));
    } catch(e){}
    return null;
  }
  async function loadState(){
    if(!window.storage){ try{ const s = await browserStorage(); if(s) window.storage = s; } catch(e){} }""", 'storage')
open(sys.argv[2], 'w', encoding='utf8').write(src); print('ok', sys.argv[2])
