// Kiểm tra dữ liệu Movers: cấu trúc đề, đáp án có trong lựa chọn, lộ trình trỏ đúng trang.
// Chạy: node tools/check-movers.mjs
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ["vocab", "grammar", "lessons", "videos", "test1", "test2", "test3", "test4"])
  vm.runInContext(fs.readFileSync(path.join(root, "data/movers", f + ".js"), "utf8"), ctx);
const M = ctx.window.MOV, err = [], ok = (c, m) => { if (!c) err.push(m); };
const gaps = t => [...t.matchAll(/\{(\d+)\}/g)].map(m => +m[1]);
const RW = ["definitions", "dialogueabc", "storygap", "mcqcloze", "complete", "picwrite"];
const LS = ["lines", "notes", "matchpics", "mcqpics", "colour"];
const SP = ["diff", "story", "oddone", "personal"];
let qn = 0;
for (const t of M.tests) {
  const at = (s, i) => `${t.id} ${s}${i + 1}`;
  ok(t.rw.map(p => p.type).join() === RW.join(), t.id + " rw types");
  ok(t.ls.map(p => p.type).join() === LS.join(), t.id + " ls types");
  ok(t.sp.map(p => p.type).join() === SP.join(), t.id + " sp types");
  t.rw.forEach((p, i) => {
    const w = at("rw", i);
    if (p.type === "definitions") { const b = p.bank.map(x => x.w); ok(p.qs.length === 5, w + " 5 qs"); ok(b.includes(p.example.a), w + " ex in bank"); p.qs.forEach(q => ok(b.includes(q.a), w + " ans in bank " + q.a)); ok(new Set([p.example.a, ...p.qs.map(q => q.a)]).size === 6, w + " unique"); ok(new Set(p.bank.map(x => x.pic)).size === p.bank.length, w + " pics unique"); qn += 5; }
    if (p.type === "dialogueabc") { ok(p.qs.length === 6, w + " 6 qs"); [p.example, ...p.qs].forEach(q => ok(q.o.length === 3 && q.a >= 0 && q.a < 3, w + " abc")); qn += 6; }
    if (p.type === "storygap") { const g = gaps(p.text); ok(g.join() === "0,1,2,3,4,5", w + " gaps " + g); const b = p.bank.map(x => x.w); ok(b.includes(p.ex), w + " ex in bank"); p.ans.forEach(a => ok(b.includes(a), w + " ans in bank " + a)); ok(p.ans.length === 5 && p.titles[p.title], w + " title"); qn += 6; }
    if (p.type === "mcqcloze") { const g = gaps(p.text); ok(g.join() === "0,1,2,3,4,5" && p.gaps.length === 6, w + " gaps"); p.gaps.forEach(x => ok(x.o.length === 3 && x.o[x.a], w + " gap opt")); qn += 5; }
    if (p.type === "complete") { ok(p.qs.length === 7, w + " 7 qs"); [p.ex.a, ...p.qs.flatMap(q => q.a)].forEach(a => ok(a.split(/\s+/).length <= 3, w + " ≤3 words: " + a)); p.qs.forEach(q => { ok(q.q.includes("___"), w + " blank"); ok(p.story.toLowerCase().replace(/[–-]/g, "-").includes(q.a[0].toLowerCase().replace(/[–-]/g, "-")), w + " answer in story: " + q.a[0]); }); qn += 7; }
    if (p.type === "picwrite") { ok(p.comp.length === 2 && p.ans.length === 2 && p.free === 2, w + " 2+2+2"); p.ans.forEach(q => ok(q.k.some(k => q.a.toLowerCase().includes(k)), w + " model answer matches keyword: " + q.a)); ok(p.samples.length >= 2, w + " samples"); qn += 6; }
  });
  t.ls.forEach((p, i) => {
    const w = at("ls", i);
    if (p.type === "lines") { const ids = p.scene.items.filter(x => x.id).map(x => x.id); const named = Object.keys(p.ans); ok(named.length === 6 && named.includes(p.ex), w + " 6 incl ex"); named.forEach(n => { ok(p.names.includes(n), w + " name " + n); ok(ids.includes(p.ans[n]), w + " id " + n); ok(p.script.some(([, l]) => l.includes(n.split(" ").pop())), w + " named in script " + n); }); ok(new Set(Object.values(p.ans)).size === 6, w + " unique people"); qn += 5; }
    if (p.type === "notes") { ok(p.f.length === 5, w + " 5"); p.f.forEach(f => { const s = p.script.map(x => x[1]).join(" ").toLowerCase(); ok(f.a.some(a => s.includes(a.toLowerCase())), w + " answer heard: " + f.a[0]); }); qn += 5; }
    if (p.type === "matchpics") { ok(p.people.length === 6, w + " 6 people"); p.people.forEach(n => ok(p.pics[p.ans[n]], w + " pic " + n)); ok(new Set(Object.values(p.ans)).size === 6, w + " unique"); qn += 5; }
    if (p.type === "mcqpics") { ok(p.qs.length === 5, w + " 5"); p.qs.forEach(q => ok(q.o.length === 3 && q.o[q.a], w + " opt")); qn += 5; }
    if (p.type === "colour") { const ids = p.scene.items.filter(x => x.id).map(x => x.id); ok(p.tasks.length === 5, w + " 5 tasks"); [p.ex, ...p.tasks].forEach(x => ok(ids.includes(x.id), w + " id " + x.id)); const s = p.script.map(x => x[1]).join(" ").toLowerCase(); p.tasks.forEach(x => ok(s.includes((x.c || x.w).toLowerCase()), w + " heard " + (x.c || x.w))); qn += 5; }
  });
  t.sp.forEach((p, i) => {
    const w = at("sp", i);
    if (p.type === "diff") ok(p.lines.length === 5, w + " 1 ex + 4");
    if (p.type === "story") ok(p.panels.length === 4, w + " 4 panels");
    if (p.type === "oddone") { ok(p.sets.length === 4, w + " 4 sets"); p.sets.forEach(s => ok(s.o.length === 4 && s.o[s.a] && s.m.toLowerCase().includes(s.o[s.a].l.toLowerCase()), w + " set reason mentions answer " + s.o[s.a]?.l)); }
    if (p.type === "personal") ok(p.qs.length >= 4, w + " qs");
  });
}
// grammar & lessons
M.grammar.forEach(g => g.qs.forEach(q => { if (q.o) ok(q.o[q.a] !== undefined && new Set(q.o).size === q.o.length, "grammar " + g.id + " " + q.q); else ok(Array.isArray(q.a) && q.a.length, "grammar write " + g.id); }));
ok(M.lessons.length === 15, "15 lessons");
M.lessons.forEach(l => { ok(l.try.length >= 1, "try " + l.id); l.try.forEach(q => { if (q.o) ok(q.o[q.a] !== undefined, "try " + l.id); else ok(Array.isArray(q.a), "try write " + l.id); }); });
const vocabIds = M.vocab.map(v => v.id), gIds = M.grammar.map(g => g.id), lIds = M.lessons.map(l => l.id);
const route = r => { let m;
  if ((m = r.match(/^vocab-(.+)$/))) return vocabIds.includes(m[1]);
  if ((m = r.match(/^grammar-(.+)$/))) return gIds.includes(m[1]);
  if ((m = r.match(/^learn-(.+)$/))) return lIds.includes(m[1]);
  if ((m = r.match(/^(rw|ls|sp)(\d)-(t\d)$/))) { const t = M.tests.find(x => x.id === m[3]); return !!(t && t[m[1]][+m[2] - 1]); }
  if ((m = r.match(/^mock-(t\d)-(rw|ls)$/))) return !!M.tests.find(x => x.id === m[1]);
  return r === "tips"; };
const items = M.plan.flatMap(w => w.items);
items.forEach(([r]) => ok(route(r), "plan route " + r));
const words = M.vocab.reduce((a, t) => a + t.words.length, 0);
console.log(`tests ${M.tests.length}, scored items ${qn} (${qn / M.tests.length}/test), vocab ${M.vocab.length} topics / ${words} words, grammar ${M.grammar.length} / ${M.grammar.reduce((a, g) => a + g.qs.length, 0)} qs, lessons ${M.lessons.length}, plan ${items.length}, tips ${M.tips.length}`);
console.log(err.length ? "PROBLEMS:\n" + err.join("\n") : "movers checks OK");
