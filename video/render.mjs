// Usage: node render.mjs <id|all> [more ids…] [--movers|--ket|--pet] [--stills]
//   Flyers scripts: scripts/*.mjs → ../videos/<id>.mp4, index in ../data/videos.js (window.FLY.videos)
//   Movers scripts (--movers): scripts/movers/*.mjs → ../videos/movers/<id>.mp4, index in ../data/movers/videos.js (window.MOV.videos)
//   KET/PET (--ket, --pet): scripts/ket/*.mjs → ../videos/ket/<id>.mp4, ../data/ket/videos.js (window.KET.videos); tương tự cho pet.
//   Work files (voice cache, stills) go to C:\Users\bacth\YLE-Video\[movers\]<id>.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { render, stills } from "./lib/engine.mjs";
import { makeLesson } from "./lib/yle.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const movers = args.includes("--movers"), kp = args.includes("--ket") ? "ket" : args.includes("--pet") ? "pet" : "";
const L = kp
  ? { level: kp.toUpperCase(), scripts: "scripts/" + kp, work: "C:/Users/bacth/YLE-Video/" + kp, out: path.join(here, "..", "videos", kp), web: "videos/" + kp, data: path.join(here, "..", "data", kp, "videos.js"), obj: kp.toUpperCase() }
  : movers
  ? { level: "Movers", scripts: "scripts/movers", work: "C:/Users/bacth/YLE-Video/movers", out: path.join(here, "..", "videos", "movers"), web: "videos/movers", data: path.join(here, "..", "data", "movers", "videos.js"), obj: "MOV" }
  : { level: "Flyers", scripts: "scripts", work: "C:/Users/bacth/YLE-Video", out: path.join(here, "..", "videos"), web: "videos", data: path.join(here, "..", "data", "videos.js"), obj: "FLY" };
const all = [];
for (const f of ["rw", "rd", "wr", "ls", "sp"]) {
  const p = path.join(here, L.scripts, f + ".mjs");
  if (fs.existsSync(p)) all.push(...(await import("./" + L.scripts + "/" + f + ".mjs")).default);
}
const want = args.filter((a) => !a.startsWith("--"));
const list = want.includes("all") ? all : all.filter((s) => want.includes(s.id));
if (!list.length) { console.error("usage: node render.mjs <id|all> [--movers] [--stills]  ids: " + all.map((s) => s.id).join(" ")); process.exit(1); }
fs.mkdirSync(L.out, { recursive: true });
const metaFile = path.join(L.out, "videos.json");
// Nhiều tiến trình có thể cùng dựng: khóa bằng thư mục rồi mới đọc, sửa và ghi danh mục.
function updateIndex(add) {
  const lock = metaFile + ".lock", t0 = Date.now();
  for (;;) {
    try { fs.mkdirSync(lock); break; } catch (e) {
      if (Date.now() - t0 > 20000) throw new Error("index locked: " + lock);
      Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50);
    }
  }
  try {
    const old = fs.existsSync(metaFile) ? JSON.parse(fs.readFileSync(metaFile, "utf8")) : {};
    const all2 = { ...old, ...add }, meta = Object.fromEntries(all.filter((s) => all2[s.id]).map((s) => [s.id, all2[s.id]]));
    fs.writeFileSync(metaFile, JSON.stringify(meta, null, 1));
    fs.writeFileSync(L.data, `// Tạo tự động bởi video/render.mjs — clip bài giảng ${L.level} (giọng Anh, phụ đề Việt).\nwindow.${L.obj} = window.${L.obj} || { vocab: [], tests: [] };\nwindow.${L.obj}.videos = ` + JSON.stringify(meta, null, 1) + ";\n");
  } finally { fs.rmdirSync(lock); }
}
if (args.includes("--add")) { // ghi lại danh mục cho clip đã dựng: --add <id> <giây>
  updateIndex({ [want[0]]: { file: `${L.web}/${want[0]}.mp4`, poster: `${L.web}/${want[0]}.jpg`, dur: +want[1] } }); process.exit(0);
}
for (const s of list) {
  const t0 = Date.now(), work = path.join(L.work, s.id);
  const lesson = makeLesson(s, L.level);
  if (args.includes("--stills")) {
    const { dir, total, warnings } = await stills(lesson, work);
    warnings.forEach((w) => console.log(`  ! ${s.id} ${w}`));
    console.log(`${s.id}: stills → ${dir} (${total.toFixed(0)} s)`);
  } else {
    const { mp4, total } = await render(lesson, work, path.join(L.out, s.id + ".mp4"));
    updateIndex({ [s.id]: { file: `${L.web}/${s.id}.mp4`, poster: `${L.web}/${s.id}.jpg`, dur: Math.round(total) } });
    console.log(`${s.id}: done ${mp4} (${total.toFixed(0)} s video, ${((Date.now() - t0) / 1000).toFixed(0)} s to render, ${(fs.statSync(mp4).size / 1e6).toFixed(1)} MB)`);
  }
}
