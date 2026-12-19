// Thu sẵn các đoạn nghe KET/PET: node audio.mjs [ket|pet]  (không ghi gì = cả hai)
//   Giọng Edge TTS cho từng câu (lưu tạm ở C:/Users/bacth/YLE-Video/audio), ghép bằng ffmpeg → ../audio/<level>/<id>.mp3
//   và ../data/<level>/audio.js: { id: { f: file, c: [giây bắt đầu từng câu], d: độ dài, h: mã lời thoại } }.
//   Chạy lại chỉ làm những đoạn có lời thoại đã đổi.
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import ffmpegPath from "ffmpeg-static";
import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { scriptsOf, hashOf } from "../tools/audio-ids.mjs";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = "C:/Users/bacth/YLE-Video/audio";
const V = {
  M: { name: "en-GB-RyanNeural", rate: "-8%" }, W: { name: "en-GB-SoniaNeural", rate: "-8%" },
  B: { name: "en-GB-ThomasNeural", rate: "-8%", pitch: "+14%" }, G: { name: "en-GB-LibbyNeural", rate: "-8%", pitch: "+6%" },
  N: { name: "en-GB-SoniaNeural", rate: "-8%" }, E: { name: "en-GB-SoniaNeural", rate: "-8%" },
  X: { name: "en-IE-ConnorNeural", rate: "-8%" }, Y: { name: "en-IE-EmilyNeural", rate: "-8%" }
};
const run = args => new Promise((res, rej) => { const p = spawn(ffmpegPath, ["-hide_banner", "-y", ...args]); let e = ""; p.stderr.on("data", d => e += d); p.on("close", c => c && args.includes("-c:a") ? rej(new Error(e.slice(-600))) : res(e)); });
const secsOf = async f => { const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(await run(["-i", f])); if (!m) throw new Error("no duration " + f); return +m[1] * 3600 + +m[2] * 60 + +m[3]; };
// "H-A-N-L-E-Y" → đọc từng chữ cái
const spoken = s => s.replace(/\b[A-Z](?:-[A-Z])+\b/g, m => m.split("-").join(", ")).replace(/&/g, " and ").replace(/[<>]/g, " ").replace(/\s+/g, " ").trim();
async function tts(v, text) {
  const file = path.join(CACHE, crypto.createHash("md5").update(JSON.stringify([v, text])).digest("hex") + ".mp3");
  for (let k = 1; !fs.existsSync(file); k++) {
    const tmp = fs.mkdtempSync(path.join(CACHE, "tmp-"));
    try {
      const t = new MsEdgeTTS(); await t.setMetadata(v.name, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
      const { audioFilePath } = await t.toFile(tmp, text, { rate: v.rate, ...(v.pitch ? { pitch: v.pitch } : {}) }); t.close();
      const b = fs.readFileSync(audioFilePath); if (b.length < 1000) throw new Error("empty audio");
      fs.writeFileSync(file, b);
    } catch (e) { if (k >= 6) throw e; await new Promise(r => setTimeout(r, 1500 * k)); } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  }
  return file;
}
fs.mkdirSync(CACHE, { recursive: true });
for (const lv of process.argv[2] ? [process.argv[2]] : ["ket", "pet"]) {
  const ctx = { window: {} }; vm.createContext(ctx); const dir = path.join(root, "data", lv), obj = lv.toUpperCase();
  for (const f of fs.readdirSync(dir).filter(f => /^(lessons|audio|test\d+)\.js$/.test(f))) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx);
  const D = ctx.window[obj], old = D.audio || {}, out = {}, list = scriptsOf(D), todo = [...list];
  fs.mkdirSync(path.join(root, "audio", lv), { recursive: true });
  let made = 0;
  const work = async () => { for (let it; (it = todo.shift());) {
    const [id, script] = it, h = hashOf(script), f = `audio/${lv}/${id}.mp3`, dest = path.join(root, f);
    if (old[id]?.h === h && fs.existsSync(dest)) { out[id] = old[id]; continue; }
    const parts = []; let at = .3; const c = [];
    for (const [sp, line] of script) { const file = await tts(V[sp], spoken(line)); const d = await secsOf(file); c.push(+at.toFixed(2)); parts.push({ file, at }); at += d + (script.length > 1 ? .15 : 0); }
    const d = +(at + .2).toFixed(2);
    const filt = parts.map((p, i) => `[${i}:a]adelay=${Math.round(p.at * 1000)}:all=1[a${i}]`).join(";") + ";" + parts.map((_, i) => `[a${i}]`).join("") + `amix=inputs=${parts.length}:normalize=0:duration=longest,apad=whole_dur=${d}[o]`;
    await run([...parts.flatMap(p => ["-i", p.file]), "-filter_complex", filt, "-map", "[o]", "-ac", "1", "-ar", "24000", "-c:a", "libmp3lame", "-b:a", "48k", dest]);
    out[id] = { f, c, d, h }; made++;
  } };
  await Promise.all([work(), work(), work(), work()]);
  const sorted = Object.fromEntries(list.map(([id]) => [id, out[id]]));
  fs.writeFileSync(path.join(dir, "audio.js"), `// Tạo tự động bởi video/audio.mjs — đoạn nghe ${obj} thu sẵn (giọng Microsoft Edge TTS).\nwindow.${obj} = window.${obj} || { vocab: [], tests: [] };\nwindow.${obj}.audio = ${JSON.stringify(sorted).replace(/\},"/g, '},\n"')};\n`);
  console.log(`${lv}: ${list.length} clips, ${made} new, ${(Object.values(sorted).reduce((a, x) => a + x.d, 0) / 60).toFixed(1)} min`);
}
