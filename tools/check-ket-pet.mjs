// Kiểm tra dữ liệu KET và PET: cấu trúc đề theo Cambridge, đáp án hợp lệ, lộ trình trỏ đúng trang, âm thanh đủ và khớp lời thoại.
// Chạy: node tools/check-ket-pet.mjs [--print]   (--print: in mọi câu kèm đáp án để đọc soát)
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { scriptsOf, hashOf } from "./audio-ids.mjs";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const err = [], ok = (c, m) => { if (!c) err.push(m); };
const gaps = t => [...t.matchAll(/\{(\d+)\}/g)].map(m => +m[1]).join();
const seq = n => Array.from({ length: n }, (_, i) => i + 1).join();
const low = s => String(s).toLowerCase();
const wc = s => (s.match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g) || []).length;
const SPEC = {
  ket: { obj: "KET", rw: [["signs", 6, 3], ["match3", 7], ["mcq", 5, 3], ["mcqcloze", 6, 3], ["onegap", 6], ["compose"], ["compose"]],
    ls: [["mcqpics", 5], ["notes", 5], ["mcq", 5, 3], ["mcq", 5, 3], ["matchlist", 5]], sp: [["personal"], ["discuss"]], mock: "rw|ls", lessons: 14 },
  pet: { obj: "PET", rd: [["signs", 5, 3], ["match8", 5], ["mcq", 5, 4], ["gapped", 5], ["mcqcloze", 6, 4], ["onegap", 6]], wr: [["compose"], ["compose"]],
    ls: [["mcqpics", 7], ["mcq", 6, 3], ["notes", 6], ["mcq", 6, 3]], sp: [["personal"], ["photo"], ["discuss"], ["personal"]], mock: "rd|wr|ls", lessons: 16 } };
for (const [lv, S] of Object.entries(SPEC)) {
  const ctx = { window: {} }; vm.createContext(ctx);
  const dir = path.join(root, "data", lv);
  const tests = fs.readdirSync(dir).filter(f => /^test\d+\.js$/.test(f)).sort();
  for (const f of ["vocab.js", "grammar.js", "lessons.js", "audio.js", "videos.js", ...tests]) if (fs.existsSync(path.join(dir, f))) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx);
  const D = ctx.window[S.obj], keys = { A: 0, B: 0, C: 0, D: 0 };
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const f of ["vocab.js", "grammar.js", "lessons.js", "audio.js", "videos.js", ...tests]) ok(html.includes(`data/${lv}/${f}"`), `index.html missing data/${lv}/${f}`);
  const abc = (q, n, w) => { ok(q.o.length === n && q.o[q.a] !== undefined && new Set(q.o.map(x => x.l || x)).size === n, w + " options"); if (n) keys["ABCD"[q.a]]++; };
  for (const t of D.tests) for (const sk of ["rw", "rd", "wr", "ls", "sp"]) {
    if (!S[sk]) { ok(!t[sk], t.id + " extra " + sk); continue; }
    ok(t[sk].length === S[sk].length, `${lv} ${t.id} ${sk} parts`);
    t[sk].forEach((p, i) => {
      const [type, n, o] = S[sk][i], w = `${lv} ${t.id} ${sk}${i + 1}`;
      ok(p.type === type, w + " type " + p.type); ok(p.instr, w + " instr");
      if (["signs", "mcq", "mcqpics", "match3"].includes(type)) ok(p.qs.length === n, w + " count");
      if (type === "signs" || type === "mcq") p.qs.forEach(q => abc(q, o, w));
      if (type === "mcqpics") p.qs.forEach(q => { abc(q, 3, w); ok(q.script, w + " script"); });
      if (type === "mcq" && sk === "ls") ok(p.script || p.qs.every(q => q.script && q.ctx), w + " script");
      if (type === "match3") { ok(p.texts.length === 3, w); p.qs.forEach(q => { ok(p.texts[q.a], w); keys["ABC"[q.a]]++; }); ok([0, 1, 2].every(k => p.qs.filter(q => q.a === k).length >= 2), w + " balance"); }
      if (type === "mcqcloze") { ok(gaps(p.text) === seq(n) && p.gaps.length === n + 1, w + " gaps"); p.gaps.slice(1).forEach(g => abc(g, o, w)); }
      if (type === "onegap") { ok(gaps(p.text) === seq(n) && p.ans.length === n, w + " gaps"); p.ans.flat().forEach(a => ok(!/\s/.test(a), w + " one word: " + a)); }
      if (type === "gapped") { ok(gaps(p.text) === seq(n) && p.opts.length === 8 && p.ans.length === n && new Set(p.ans).size === n, w + " gapped"); p.ans.forEach(a => ok(p.opts["ABCDEFGH".indexOf(a)], w)); }
      if (type === "match8") { ok(p.people.length === n && p.texts.length === 8 && new Set(p.people.map(x => x.a)).size === n, w + " match8"); }
      if (type === "matchlist") { ok(p.people.length === n && p.opts.length === 8 && new Set(p.people.map(x => x.a)).size === n, w + " matchlist"); const s = low(p.script.map(x => x[1]).join(" ")); p.people.slice(1).forEach(x => ok(s.includes(low(x.n)), w + " name heard " + x.n)); }
      if (type === "notes") { ok(p.f.length === n, w + " count"); p.f.forEach(f => ok(f.a.length, w)); }
      if (type === "compose") (p.choice || [p]).forEach(c => { const k = wc(c.sample), [a, b] = p.about ? [85, 125] : [p.min, 75]; ok(k >= a && k <= b, `${w} sample ${k} words`); if (c.mail) ok(c.mail.lines.filter(l => l[1]).length === 4, w + " 4 notes"); });
      if (type === "compose" && p.pics) ok(p.pics.length === 3, w + " 3 pics");
      if (type === "compose" && p.points) ok(p.points.length === 3, w + " 3 points");
      if (type === "personal") ok(p.qs.length >= 4 && p.qs.every(q => q.q && q.m && q.tip), w);
      if (type === "photo") p.photos.forEach(x => ok(wc(x.m) >= 85, w + " model length " + wc(x.m)));
      if (type === "discuss") ok(p.pics.length >= 5 && p.phr.length && p.model.length, w);
      for (const s of [p.script, ...(p.qs || []).map(q => q.script)]) if (s) s.forEach(([v, l]) => ok("MWBGNEXY".includes(v) && l, w + " voice " + v));
      if (process.argv.includes("--print") && p.qs && !["personal"].includes(type)) p.qs.forEach((q, j) => console.log(`${w} ${j + 1}. ${q.q || ""} → ${type === "match3" ? p.texts[q.a].n : q.o[q.a].l || q.o[q.a]}`));
    });
  }
  const seen = {}; let words = 0;
  D.vocab.forEach(t => { ok(t.words.length === 15, `${lv} vocab ${t.id} ${t.words.length}`); t.words.forEach(w => { words++; ok(w.en && w.vi && w.pic && w.ex, `${lv} vocab ${t.id} ${w.en}`); ok(new RegExp("\\b" + w.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(w.ex || ""), `${lv} vocab example lacks word: ${w.en}`); ok(!seen[w.en], `${lv} vocab dup ${w.en} (${seen[w.en]}, ${t.id})`); seen[w.en] = t.id; }); });
  const qok = (q, w) => { ok(q.o ? q.o[q.a] !== undefined && new Set(q.o).size === q.o.length : Array.isArray(q.a) && q.a.length, w + " " + q.q); if (!q.o) ok(q.q.includes("___"), w + " blank " + q.q); };
  D.grammar.forEach(g => { ok(g.use && g.form && g.ex && g.mistake && g.exam && g.qs.length >= 5, `${lv} grammar ${g.id}`); g.qs.forEach(q => { qok(q, `${lv} grammar ${g.id}`); ok(q.q.includes("___") || q.o, `${lv} grammar blank ${g.id}`); }); });
  ok(D.lessons.length === S.lessons, lv + " lessons " + D.lessons.length);
  D.lessons.forEach(l => { ok(l.steps.length && l.traps.length && l.tips.length && l.example.think.length && l.example.ans && (l.example.item || l.example.say), `${lv} lesson ${l.id}`); l.try.forEach(q => qok(q, `${lv} lesson ${l.id}`)); });
  const V = D.vocab.map(x => x.id), G = D.grammar.map(x => x.id), L = D.lessons.map(x => x.id);
  const route = r => { let m;
    if ((m = r.match(/^vocab-(.+)$/))) return V.includes(m[1]);
    if ((m = r.match(/^grammar-(.+)$/))) return G.includes(m[1]);
    if ((m = r.match(/^learn-(.+)$/))) return L.includes(m[1]);
    if ((m = r.match(/^(rw|rd|wr|ls|sp)(\d)-(t\d+)$/))) return !!D.tests.find(x => x.id === m[3])?.[m[1]]?.[m[2] - 1];
    if ((m = r.match(/^mock-(t\d+)-(\w+)$/))) return new RegExp(`^(${S.mock})$`).test(m[2]) && D.tests.some(x => x.id === m[1]);
    return r === "tips"; };
  const items = D.plan.flatMap(w => w.items); items.forEach(([r]) => ok(route(r), `${lv} plan ${r}`));
  // âm thanh
  const list = scriptsOf(D), A = D.audio || {}; let secs = 0, mb = 0;
  for (const [id, s] of list) { const a = A[id]; if (!a) { err.push(`${lv} audio missing ${id}`); continue; }
    ok(a.h === hashOf(s), `${lv} audio ${id} không khớp lời thoại hiện tại`); ok(a.c.length === s.length, `${lv} audio cues ${id}`);
    const f = path.join(root, a.f); ok(fs.existsSync(f), `${lv} audio file ${a.f}`); if (fs.existsSync(f)) mb += fs.statSync(f).size / 1e6; secs += a.d; }
  // clip bài giảng
  const VD = D.videos || {}; let vmb = 0, vs = 0;
  for (const l of D.lessons) { const v = VD[l.id]; if (!v) { err.push(`${lv} clip missing ${l.id}`); continue; }
    for (const p of [v.file, v.poster]) { const q = path.join(root, p); ok(fs.existsSync(q) && fs.statSync(q).size > 5000, `${lv} clip file ${p}`); if (fs.existsSync(q)) vmb += fs.statSync(q).size / 1e6; } ok(v.dur > 90 && v.dur < 240, `${lv} clip length ${l.id} ${v.dur}`); vs += v.dur; }
  ok(Object.keys(VD).every(k => D.lessons.some(l => l.id === k)), `${lv} clip extra`);
  console.log(`${lv}: clips ${Object.keys(VD).length}/${D.lessons.length}, ${Math.round(vs / 60)} min, ${vmb.toFixed(1)} MB`);
  ok(Object.keys(A).length === list.length, `${lv} audio extra entries`);
  console.log(`${lv}: tests ${D.tests.length}, vocab ${D.vocab.length}/${words}, grammar ${G.length}/${D.grammar.reduce((a, g) => a + g.qs.length, 0)} qs, lessons ${L.length}, plan ${items.length}, audio ${list.length} clips ${Math.round(secs / 60)} min ${mb.toFixed(1)} MB, key spread ${JSON.stringify(keys)}`);
}
console.log(err.length ? "PROBLEMS:\n" + err.join("\n") : "KET & PET checks OK");
process.exitCode = err.length ? 1 : 0;
