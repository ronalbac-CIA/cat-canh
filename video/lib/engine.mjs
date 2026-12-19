// Video engine for Cất Cánh lesson clips: English narration (Edge neural TTS), bilingual subtitles
// (Vietnamese large, English small), frames drawn with @napi-rs/canvas, encoded with ffmpeg.
// Adapted from TDN-Prep/video/lib/engine.mjs.
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import ffmpegPath from "ffmpeg-static";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { spawn, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const W = 1280;
export const H = 720;
export const FPS = 30;

const FONTS = "C:/Windows/Fonts";
GlobalFonts.registerFromPath(`${FONTS}/segoeui.ttf`, "BBC Regular");
GlobalFonts.registerFromPath(`${FONTS}/seguisb.ttf`, "BBC Semibold");
GlobalFonts.registerFromPath(`${FONTS}/segoeuib.ttf`, "BBC Bold");

export const C = {
  bg: "#F3F9FF", ink: "#16324F", soft: "#5B6B7F", line: "#D5E3F2", card: "#FFFFFF",
  sky: "#1D8AE0", sun: "#FFC83D", coral: "#EF6C3C", green: "#2E9E4F", red: "#D6364A", purple: "#8A4FD8", grey: "#C9D4E0",
};

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (p) => 1 - Math.pow(1 - clamp(p), 3);
export const anim = (t, delay = 0, dur = 0.5) => ease((t - delay) / dur);

export function font(size, weight = 400) {
  const fam = weight >= 700 ? "BBC Bold" : weight >= 600 ? "BBC Semibold" : "BBC Regular";
  return `${size}px "${fam}"`;
}
export function text(ctx, str, x, y, { size = 28, weight = 400, color = C.ink, align = "left", alpha = 1 } = {}) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.font = font(size, weight);
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(str, x, y);
  ctx.restore();
}
export function wrap(ctx, str, maxW, size, weight = 400) {
  ctx.save();
  ctx.font = font(size, weight);
  const lines = [];
  let cur = "";
  for (const w of String(str).split(/\s+/)) {
    const next = cur ? cur + " " + w : w;
    if (ctx.measureText(next).width > maxW && cur) { lines.push(cur); cur = w; } else cur = next;
  }
  if (cur) lines.push(cur);
  ctx.restore();
  return lines;
}
export function para(ctx, str, x, y, maxW, opts = {}) {
  const size = opts.size ?? 28, lh = opts.lineHeight ?? size * 1.32;
  const lines = wrap(ctx, str, maxW, size, opts.weight);
  lines.forEach((l, i) => text(ctx, l, x, y + i * lh, { ...opts, size }));
  return lines.length * lh;
}
export function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
export function box(ctx, x, y, w, h, { fill = C.card, stroke = C.line, r = 18, alpha = 1, lineWidth = 2 } = {}) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha *= alpha;
  rrect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) { ctx.lineWidth = lineWidth; ctx.strokeStyle = stroke; ctx.stroke(); }
  ctx.restore();
}

// ---------- subtitles: Vietnamese (large) + English (small) ----------
export const warnings = new Set();
const sentences = (s) => String(s).split(/(?<=[.!?])\s+(?=[A-ZÀ-Ỹ"'‘“(0-9])/u).filter(Boolean);
function partAt(str, t, dur) {
  const parts = sentences(str);
  const total = parts.reduce((s, p) => s + p.length, 0);
  let acc = 0;
  for (const p of parts) { acc += p.length; if (t < (acc / total) * dur) return p; }
  return parts[parts.length - 1];
}
export const WHO = { M: ["Man", "Người đàn ông"], W: ["Woman", "Người phụ nữ"], B: ["Boy", "Cậu bé"], G: ["Girl", "Cô bé"], E: ["Examiner", "Giám khảo"], K: ["Child", "Em"] };
function drawSubtitle(ctx, b, t) {
  if (!b.audioDur || b.sub === false || t > b.audioDur + 0.4) return;
  const who = b.voice && (b.who || WHO)[b.voice];
  let en = partAt(b.en, t, b.audioDur), vi = b.vi ? partAt(b.vi, t, b.audioDur) : "";
  if (who) { en = `${who[0]}: ${en}`; vi = vi && `${who[1]}: ${vi}`; }
  const enAll = wrap(ctx, en, W - 220, 21, 400), viAll = vi ? wrap(ctx, vi, W - 220, 27, 700) : [];
  if (enAll.length > 2 || viAll.length > 2) warnings.add(`${b.si}.${b.bi} subtitle cut: ${vi}`);
  const enL = enAll.slice(0, 2), viL = viAll.slice(0, 2);
  const h = enL.length * 27 + viL.length * 35 + 26;
  const y0 = H - h - 14;
  ctx.save();
  ctx.globalAlpha = 0.88;
  rrect(ctx, 70, y0, W - 140, h, 16);
  ctx.fillStyle = "#10243A";
  ctx.fill();
  ctx.restore();
  let y = y0 + 34;
  enL.forEach((l) => { text(ctx, l, W / 2, y - 6, { size: 21, color: "#B8CCE0", align: "center" }); y += 27; });
  viL.forEach((l) => { text(ctx, l, W / 2, y + 2, { size: 27, weight: 700, color: "#FFFFFF", align: "center" }); y += 35; });
}

// ---------- voices ----------
// T teacher (narrator), M man, W woman, B boy, G girl, E examiner, K child answering.
const VOICES = {
  T: { name: "en-GB-SoniaNeural", rate: "-8%" },
  M: { name: "en-GB-RyanNeural", rate: "-6%" },
  W: { name: "en-GB-LibbyNeural", rate: "-6%" },
  B: { name: "en-GB-ThomasNeural", rate: "-4%", pitch: "+22%" },
  G: { name: "en-GB-MaisieNeural", rate: "-6%" },
  E: { name: "en-GB-RyanNeural", rate: "-10%" },
  K: { name: "en-GB-MaisieNeural", rate: "-6%" },
};
// KET/PET: giọng thiếu niên, trùng giọng với các bài nghe trên website.
export const TEEN_VOICES = {
  ...VOICES,
  W: { name: "en-IE-EmilyNeural", rate: "-6%" },
  B: { name: "en-GB-ThomasNeural", rate: "-6%", pitch: "+14%" },
  G: { name: "en-GB-LibbyNeural", rate: "-6%", pitch: "+6%" },
  K: { name: "en-GB-LibbyNeural", rate: "-6%", pitch: "+6%" },
};
async function speakOnce(str, file, v) {
  const tmp = fs.mkdtempSync(path.join(path.dirname(file), "tmp-"));
  try {
    const tts = new MsEdgeTTS();
    await tts.setMetadata(v.name, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);
    const { audioFilePath } = await tts.toFile(tmp, str, { rate: v.rate, ...(v.pitch ? { pitch: v.pitch } : {}) });
    tts.close();
    const buf = fs.readFileSync(audioFilePath);
    if (buf.length < 1000) throw new Error("TTS returned no audio");
    fs.writeFileSync(file, buf);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}
async function speak(str, file, v) {
  const safe = str.replace(/&/g, " and ").replace(/[<>]/g, " ").replace(/\s+/g, " ").trim();
  for (let attempt = 1; ; attempt++) {
    try { return await speakOnce(safe, file, v); } catch (e) {
      if (attempt >= 7) throw new Error(`TTS failed for "${str.slice(0, 50)}…": ${e.message}`);
      process.stdout.write(`retry ${attempt} … `);
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}
function duration(file) {
  // ffmpeg đôi khi không khởi động được khi máy đang bận: thử lại vài lần
  for (let k = 1; ; k++) {
    const r = spawnSync(ffmpegPath, ["-hide_banner", "-i", file], { encoding: "utf8" });
    const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(r.stderr || "");
    if (m) return +m[1] * 3600 + +m[2] * 60 + +m[3];
    if (k >= 5) throw new Error(`cannot read duration of ${file}: ${r.error || r.stderr}`);
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500 * k);
  }
}

// ---------- timeline & render ----------
async function timeline(lesson, outDir) {
  const audioDir = path.join(outDir, "..", "_audio");
  fs.mkdirSync(audioDir, { recursive: true });
  const beats = [];
  let clock = 0;
  for (const [si, scene] of lesson.scenes.entries()) {
    for (const [bi, beat] of scene.beats.entries()) {
      const b = { ...beat, scene, si, bi, start: clock, who: lesson.who };
      if (beat.en) {
        const v = (lesson.voices ?? VOICES)[beat.voice ?? "T"];
        const spoken = beat.say ?? beat.en;
        const hash = crypto.createHash("sha1").update(JSON.stringify(v) + spoken).digest("hex").slice(0, 14);
        b.audio = path.join(audioDir, `${hash}.mp3`);
        if (!fs.existsSync(b.audio)) { process.stdout.write(`voice ${si}.${bi} … `); await speak(spoken, b.audio, v); console.log("ok"); }
        b.audioDur = duration(b.audio);
        b.dur = b.audioDur + (beat.after ?? 0.6);
      } else b.dur = beat.hold ?? 3;
      b.dur = Math.max(b.dur, beat.min ?? 0);
      clock += b.dur;
      beats.push(b);
    }
  }
  console.log(`timeline: ${beats.length} beats, ${clock.toFixed(1)} s`);
  return { beats, total: clock };
}
function drawFrame(ctx, lesson, b, t, time, total) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  lesson.frame(ctx, { scene: b.scene, si: b.si, bi: b.bi, t, T: b.dur, beat: b, time, total });
  drawSubtitle(ctx, b, t);
}
export async function stills(lesson, outDir) {
  const { beats, total } = await timeline(lesson, outDir);
  const dir = path.join(outDir, "stills");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const canvas = createCanvas(W, H), ctx = canvas.getContext("2d");
  for (const b of beats) {
    const t = Math.max(0, (b.audioDur ?? b.dur) - 0.4);
    drawFrame(ctx, lesson, b, t, b.start + t, total);
    fs.writeFileSync(path.join(dir, `${String(b.si).padStart(2, "0")}-${String(b.bi).padStart(2, "0")}.png`), canvas.toBuffer("image/png"));
  }
  return { dir, total, warnings: [...warnings].splice(0) };
}
export async function render(lesson, outDir, mp4) {
  fs.mkdirSync(outDir, { recursive: true });
  const { beats, total } = await timeline(lesson, outDir);
  const audioOut = path.join(outDir, "narration.m4a");
  const voiced = beats.filter((b) => b.audio);
  const args = ["-y", "-hide_banner", "-loglevel", "error"];
  voiced.forEach((b) => args.push("-i", b.audio));
  const filt = voiced.map((b, i) => `[${i}:a]adelay=${Math.round(b.start * 1000)}:all=1[a${i}]`).join(";")
    + ";" + voiced.map((_, i) => `[a${i}]`).join("") + `amix=inputs=${voiced.length}:normalize=0:duration=longest,apad=whole_dur=${total.toFixed(3)}[out]`;
  args.push("-filter_complex", filt, "-map", "[out]", "-c:a", "aac", "-b:a", "96k", audioOut);
  const ar = spawnSync(ffmpegPath, args, { encoding: "utf8" });
  if (ar.status !== 0) throw new Error("audio mix failed: " + ar.stderr);

  const partial = mp4.replace(/\.mp4$/, ".partial.mp4");
  const ff = spawn(ffmpegPath, [
    "-y", "-hide_banner", "-loglevel", "error",
    "-f", "rawvideo", "-pix_fmt", "rgba", "-s", `${W}x${H}`, "-r", String(FPS), "-i", "pipe:0",
    "-i", audioOut,
    "-c:v", "libx264", "-preset", "medium", "-crf", "25", "-tune", "stillimage", "-pix_fmt", "yuv420p",
    "-c:a", "copy", "-shortest", "-movflags", "+faststart", partial,
  ], { stdio: ["pipe", "inherit", "inherit"] });
  const done = new Promise((res, rej) => ff.on("close", (code) => (code === 0 ? res() : rej(new Error("ffmpeg exit " + code)))));
  const canvas = createCanvas(W, H), ctx = canvas.getContext("2d");
  const nFrames = Math.ceil(total * FPS);
  let bi = 0, key = "", frame = null;
  for (let f = 0; f < nFrames; f++) {
    const time = f / FPS;
    while (bi < beats.length - 1 && time >= beats[bi].start + beats[bi].dur) bi++;
    const b = beats[bi];
    // Chỉ vẽ lại khi hình có thể đổi: hiệu ứng đầu mỗi đoạn (3,3 s), đồng hồ đếm ngược, phụ đề, thanh tiến độ.
    const t = time - b.start, sub = b.audioDur && t <= b.audioDur + 0.4 ? partAt(b.en, t, b.audioDur) + "|" + (b.vi ? partAt(b.vi, t, b.audioDur) : "") : "";
    const k = [bi, t < 3.3 || !b.audio ? f : "", sub, Math.round((W * time) / total)].join("|");
    if (k !== key) {
      key = k;
      drawFrame(ctx, lesson, b, t, time, total);
      const px = ctx.getImageData(0, 0, W, H).data;
      frame = Buffer.from(px.buffer, px.byteOffset, px.byteLength);
    }
    if (!ff.stdin.write(frame)) await new Promise((r) => ff.stdin.once("drain", r));
    if (f % (FPS * 30) === 0) console.log(`frame ${f}/${nFrames}`);
  }
  ff.stdin.end();
  await done;
  fs.renameSync(partial, mp4);
  // poster frame at 3 s
  spawnSync(ffmpegPath, ["-y", "-hide_banner", "-loglevel", "error", "-ss", "3", "-i", mp4, "-frames:v", "1", "-vf", "scale=640:-2", "-q:v", "4", mp4.replace(/\.mp4$/, ".jpg")]);
  return { mp4, total };
}
