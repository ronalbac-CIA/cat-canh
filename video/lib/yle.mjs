// Lesson template for Cất Cánh clips: one script object → scenes of narrated beats.
// Script format: see scripts/*.mjs. Narration is English; every beat carries a Vietnamese subtitle.
import { C, W, H, anim, ease, clamp, text, para, box, rrect, wrap, font, warnings, WHO, TEEN_VOICES } from "./engine.mjs";

const SKILL = {
  rw: { en: "Reading & Writing", vi: "Đọc & Viết", c: C.sky, soft: "#E3F1FD" },
  rd: { en: "Reading", vi: "Đọc", c: C.sky, soft: "#E3F1FD" },
  wr: { en: "Writing", vi: "Viết", c: "#B8317F", soft: "#FBE6F2" },
  ls: { en: "Listening", vi: "Nghe", c: C.coral, soft: "#FDEBE3" },
  sp: { en: "Speaking", vi: "Nói", c: C.purple, soft: "#F0E8FC" },
};
const SUB_TOP = 588;
// Giữ nguyên dòng trống và khoảng cách giữa A, B, C khi dòng vừa khổ; chỉ ngắt dòng khi quá dài.
const wrapNL = (ctx, s, w, size, weight) => String(s).split("\n").flatMap((l) => {
  if (!l.trim()) return [""];
  ctx.save(); ctx.font = font(size, weight); const fits = ctx.measureText(l).width <= w; ctx.restore();
  if (fits) return [l.trimEnd()];
  const groups = l.split(/ {3,}/); // "câu hỏi     A  …     B  …": mỗi phần xuống một dòng, ghép lại khi còn chỗ
  if (groups.length === 1) return wrap(ctx, l, w, size, weight);
  ctx.save(); ctx.font = font(size, weight); const out = [];
  for (const g of groups) { const join = out.length && /^[A-D] /.test(out[out.length - 1]) ? out[out.length - 1] + "     " + g : ""; if (join && ctx.measureText(join).width <= w) out[out.length - 1] = join; else out.push(g); }
  ctx.restore(); return out;
});
export const BRAND = "Cất Cánh";

function header(ctx, sk, label, time, total, level) {
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, W, H);
  plane(ctx, 52, 34, 0.55, sk.c);
  text(ctx, `${BRAND} · ${level}`, 78, 42, { size: 21, weight: 700, color: C.ink });
  if (label) {
    ctx.save(); ctx.font = font(20, 700); const w = ctx.measureText(label).width + 34; ctx.restore();
    box(ctx, W - 40 - w, 16, w, 36, { fill: sk.c, stroke: null, r: 18 });
    text(ctx, label, W - 40 - w / 2, 41, { size: 20, weight: 700, color: "#fff", align: "center" });
  }
  ctx.fillStyle = C.line; ctx.fillRect(0, 0, W, 6);
  ctx.fillStyle = sk.c; ctx.fillRect(0, 0, (W * time) / total, 6);
}
function plane(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.35);
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(34, -16); ctx.lineTo(6, 18); ctx.closePath();
  ctx.fillStyle = color; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(34, -16); ctx.lineTo(0, 5); ctx.closePath();
  ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fill();
  ctx.restore();
}
function cloud(ctx, x, y, s, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = "#FFFFFF";
  [[0, 0, 46, 18], [26, -12, 30, 22], [-22, -6, 24, 16]].forEach(([dx, dy, rx, ry]) => { ctx.beginPath(); ctx.ellipse(x + dx * s, y + dy * s, rx * s, ry * s, 0, 0, Math.PI * 2); ctx.fill(); });
  ctx.restore();
}
function fade(ctx, bi, t) {
  if (bi !== 0 || t >= 0.35) return;
  ctx.save(); ctx.globalAlpha = 1 - t / 0.35; ctx.fillStyle = C.bg; ctx.fillRect(0, 6, W, H); ctx.restore();
}
function check(ctx, x, y, s, color, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = s * 0.2; ctx.lineCap = ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(x, y + s * 0.5); ctx.lineTo(x + s * 0.38, y + s * 0.85); ctx.lineTo(x + s, y + s * 0.1); ctx.stroke(); ctx.restore();
}
function cross(ctx, x, y, s, color, alpha = 1) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = color; ctx.lineWidth = s * 0.2; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y); ctx.lineTo(x, y + s); ctx.stroke(); ctx.restore();
}
function dot(ctx, cx, cy, r, fill, label, alpha = 1, size = 22) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); ctx.restore();
  if (label != null) text(ctx, String(label), cx, cy + size * 0.36, { size, weight: 700, color: "#fff", align: "center", alpha });
}

// ---------- small pictures of each task (abstract, original) ----------
function lines(ctx, x, y, w, n, gap = 22, alpha = 1, gapsAt = []) {
  ctx.save(); ctx.globalAlpha *= alpha;
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = "#D9E2EC"; const lw = w * (i === n - 1 ? 0.6 : 1);
    ctx.fillRect(x, y + i * gap, lw, 8);
    if (gapsAt.includes(i)) { ctx.fillStyle = "#fff"; ctx.fillRect(x + lw * 0.45, y + i * gap - 3, 60, 14); ctx.strokeStyle = C.coral; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + lw * 0.45, y + i * gap + 11); ctx.lineTo(x + lw * 0.45 + 60, y + i * gap + 11); ctx.stroke(); }
  }
  ctx.restore();
}
function pic(ctx, x, y, w, h, color, alpha = 1, kind = "hill") {
  box(ctx, x, y, w, h, { fill: "#EAF4FF", stroke: "#B7CBE0", r: 10, alpha });
  ctx.save(); ctx.globalAlpha *= alpha; ctx.beginPath(); rrect(ctx, x, y, w, h, 10); ctx.clip();
  ctx.fillStyle = "#9ED6A5"; ctx.beginPath(); ctx.ellipse(x + w * 0.3, y + h, w * 0.5, h * 0.35, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#7CC487"; ctx.beginPath(); ctx.ellipse(x + w * 0.85, y + h, w * 0.45, h * 0.28, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = C.sun; ctx.beginPath(); ctx.arc(x + w * 0.78, y + h * 0.28, Math.min(w, h) * 0.12, 0, Math.PI * 2); ctx.fill();
  if (kind === "people") {
    [[0.3, 0.62, color], [0.55, 0.66, C.sky], [0.75, 0.6, C.purple]].forEach(([px, py, c]) => {
      ctx.fillStyle = "#F2C9A0"; ctx.beginPath(); ctx.arc(x + w * px, y + h * py - h * 0.12, h * 0.06, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c; ctx.fillRect(x + w * px - h * 0.05, y + h * py - h * 0.06, h * 0.1, h * 0.16);
    });
  }
  ctx.restore();
}
function mock(ctx, kind, x, y, w, h, sk, t, level) {
  const a = anim(t, 0.1, 0.6);
  box(ctx, x, y, w, h, { fill: "#FFFFFF", stroke: C.line, r: 20, alpha: a });
  const ix = x + 28, iw = w - 56;
  const chips = (cy, n, cols = 5) => { for (let i = 0; i < n; i++) box(ctx, ix + (i % cols) * (iw / cols), cy + Math.floor(i / cols) * 40, iw / cols - 10, 30, { fill: sk.soft, stroke: null, r: 15, alpha: anim(t, 0.3 + i * 0.03, 0.4) }); };
  const nums = (cy, n, gap) => { for (let i = 0; i < n; i++) { dot(ctx, ix + 12, cy + i * gap, 12, sk.c, i + 1, anim(t, 0.5 + i * 0.05, 0.4), 14); lines(ctx, ix + 34, cy + i * gap - 4, iw - 120, 1, 0, anim(t, 0.5 + i * 0.05, 0.4)); box(ctx, ix + iw - 76, cy + i * gap - 12, 76, 26, { fill: "#fff", stroke: C.coral, r: 8, alpha: anim(t, 0.6 + i * 0.05, 0.4) }); } };
  const abcRows = (ax, ay, aw, n, gap, al) => { for (let i = 0; i < n; i++) { text(ctx, "ABCD"[i], ax, ay + i * gap + 7, { size: 18, weight: 700, color: sk.c, alpha: al }); lines(ctx, ax + 24, ay + i * gap - 4, aw - 34, 1, 0, al); } };
  const wave = (wx, wy, ww) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = sk.c; for (let i = 0; i < 46; i++) { const hh = 8 + 34 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)); ctx.fillRect(wx + (i * ww) / 46, wy - hh / 2, 5, hh); } ctx.restore(); };
  switch (kind) {
    case "bank": chips(y + 30, 15); nums(y + 186, 9, 28); break;
    case "bank8": for (let i = 0; i < 9; i++) { const px = ix + (i % 3) * (iw / 3), py = y + 26 + Math.floor(i / 3) * 70; pic(ctx, px, py, 56, 56, sk.c, anim(t, 0.3 + i * 0.03, 0.4)); box(ctx, px + 62, py + 14, iw / 3 - 76, 28, { fill: sk.soft, stroke: null, r: 14, alpha: anim(t, 0.3 + i * 0.03, 0.4) }); } nums(y + 260, 5, 38); break;
    case "abc3": for (let r = 0; r < 3; r++) { const py = y + 26 + r * 140; box(ctx, ix, py, iw * 0.7, 40, { fill: "#FFF2C8", stroke: null, r: 14, alpha: anim(t, 0.3 + r * 0.2, 0.4) }); [0, 1, 2].forEach((i) => { text(ctx, "ABC"[i], ix + iw * 0.3 + 4, py + 74 + i * 26, { size: 18, weight: 700, color: sk.c, alpha: anim(t, 0.4 + r * 0.2, 0.4) }); lines(ctx, ix + iw * 0.3 + 26, py + 64 + i * 26, iw * 0.6, 1, 0, anim(t, 0.4 + r * 0.2, 0.4)); }); } break;
    case "picwrite": pic(ctx, ix, y + 24, iw, 190, sk.c, a, "people"); for (let i = 0; i < 6; i++) { const py = y + 240 + i * 34; dot(ctx, ix + 12, py, 11, sk.c, i + 1, anim(t, 0.4 + i * 0.08, 0.4), 13); lines(ctx, ix + 32, py - 4, iw - 40, 1, 0, anim(t, 0.4 + i * 0.08, 0.4), i < 2 ? [0] : []); } break;
    case "pics4": for (let i = 0; i < 4; i++) { const px = ix + (i % 2) * (iw / 2), py = y + 26 + Math.floor(i / 2) * 200; pic(ctx, px, py, iw / 2 - 14, 180, sk.c, anim(t, 0.3 + i * 0.15, 0.4), "people"); dot(ctx, px + 20, py + 20, 14, sk.c, i + 1, anim(t, 0.3 + i * 0.15, 0.4), 16); } break;
    case "odd": for (let r = 0; r < 4; r++) { const py = y + 26 + r * 102; for (let i = 0; i < 4; i++) { const px = ix + i * (iw / 4); pic(ctx, px, py, iw / 4 - 12, 86, sk.c, anim(t, 0.3 + r * 0.12 + i * 0.03, 0.4)); } if (r === 0) { const px = ix + 2 * (iw / 4) + (iw / 4 - 12) / 2; ctx.save(); ctx.globalAlpha = anim(t, 1.0, 0.4); ctx.strokeStyle = C.coral; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(px, py + 43, iw / 8, 50, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); } } break;
    case "dialogue": {
      for (let i = 0; i < 4; i++) { const l = i % 2 === 0; box(ctx, l ? ix : ix + iw * 0.35, y + 30 + i * 62, iw * 0.62, 46, { fill: l ? "#FFF2C8" : sk.soft, stroke: null, r: 16, alpha: anim(t, 0.3 + i * 0.12, 0.4) }); }
      for (let i = 0; i < 8; i++) text(ctx, "ABCDEFGH"[i], ix + (i % 4) * (iw / 4) + 8, y + 320 + Math.floor(i / 4) * 52, { size: 26, weight: 700, color: sk.c, alpha: anim(t, 0.8 + i * 0.04, 0.4) });
      lines(ctx, ix + 30, y + 312, iw / 4 - 50, 1, 0, a); break;
    }
    case "story": pic(ctx, ix, y + 26, iw * 0.42, 120, sk.c, a); lines(ctx, ix + iw * 0.47, y + 36, iw * 0.53, 5, 22, a, [1, 3]); lines(ctx, ix, y + 170, iw, 4, 24, a, [0, 2]); chips(y + 280, 10); break;
    case "abc": text(ctx, "Title", ix, y + 50, { size: 24, weight: 700, alpha: a }); lines(ctx, ix, y + 76, iw, 8, 26, a, [1, 3, 5, 7]); [0, 1, 2].forEach((i) => text(ctx, ["A  big", "B  bigger", "C  biggest"][i], ix + i * (iw / 3), y + 330, { size: 22, weight: 700, color: sk.c, alpha: anim(t, 0.6 + i * 0.1, 0.4) })); break;
    case "sentences": pic(ctx, ix, y + 26, iw * 0.35, 100, sk.c, a, "people"); lines(ctx, ix + iw * 0.4, y + 32, iw * 0.6, 4, 22, a); nums(y + 160, 7, 30); break;
    case "letter": text(ctx, "Dear Sam,", ix, y + 56, { size: 26, weight: 700, alpha: a, color: sk.c }); lines(ctx, ix, y + 84, iw, 9, 28, a, [1, 3, 4, 6, 8]); text(ctx, "Love, Lucy", ix, y + 370, { size: 24, weight: 600, alpha: a }); break;
    case "pics3": [0, 1, 2].forEach((i) => pic(ctx, ix + i * (iw / 3), y + 30, iw / 3 - 14, 130, sk.c, anim(t, 0.3 + i * 0.15, 0.4), "people")); for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = "#D9E2EC"; ctx.fillRect(ix, y + 200 + i * 32, iw, 3); ctx.restore(); } break;
    case "names": pic(ctx, ix + 70, y + 70, iw - 140, 230, sk.c, a, "people"); ["Anna", "David", "Lily", "Tom", "Kim", "Sam", "Jack"].forEach((n, i) => text(ctx, n, i < 4 ? ix + i * (iw / 4) + 10 : ix + (i - 4) * (iw / 3) + 30, i < 4 ? y + 50 : y + 350, { size: 22, weight: 700, color: sk.c, alpha: anim(t, 0.4 + i * 0.06, 0.4) })); break;
    case "form": text(ctx, "School trip", ix, y + 56, { size: 28, weight: 700, alpha: a }); ["Place:", "Day:", "Time:", "Bring:", "Teacher:", ...(level === "PET" ? ["Phone:"] : [])].forEach((l, i) => { text(ctx, l, ix, y + 112 + i * 56, { size: 24, weight: 600, color: C.soft, alpha: anim(t, 0.3 + i * 0.1, 0.4) }); box(ctx, ix + 140, y + 86 + i * 56, iw - 150, 36, { fill: "#fff", stroke: C.coral, r: 8, alpha: anim(t, 0.35 + i * 0.1, 0.4) }); }); break;
    case "match": ["Mon", "Tue", "Wed", "Thu", "Fri"].forEach((d, i) => { text(ctx, d, ix, y + 52 + i * 42, { size: 22, weight: 700, color: sk.c, alpha: a }); box(ctx, ix + 70, y + 30 + i * 42, 34, 30, { fill: "#fff", stroke: C.coral, r: 6, alpha: a }); }); for (let i = 0; i < 8; i++) { pic(ctx, ix + (i % 4) * (iw / 4), y + 250 + Math.floor(i / 4) * 76, iw / 4 - 10, 66, sk.c, anim(t, 0.4 + i * 0.05, 0.4)); text(ctx, "ABCDEFGH"[i], ix + (i % 4) * (iw / 4) + 8, y + 272 + Math.floor(i / 4) * 76, { size: 18, weight: 700, alpha: anim(t, 0.4 + i * 0.05, 0.4) }); } break;
    case "abcpics": for (let r = 0; r < 2; r++) { dot(ctx, ix + 12, y + 60 + r * 170, 12, sk.c, r + 1, a, 14); lines(ctx, ix + 34, y + 56 + r * 170, iw - 60, 1, 0, a); [0, 1, 2].forEach((i) => { pic(ctx, ix + i * (iw / 3), y + 82 + r * 170, iw / 3 - 14, 100, sk.c, anim(t, 0.3 + i * 0.1 + r * 0.3, 0.4)); text(ctx, "ABC"[i], ix + i * (iw / 3) + 8, y + 104 + r * 170, { size: 20, weight: 700, alpha: anim(t, 0.3 + i * 0.1 + r * 0.3, 0.4) }); }); } break;
    case "colour": pic(ctx, ix, y + 30, iw, 270, sk.c, a, "people"); ["#D6364A", "#1D8AE0", "#2E9E4F", "#FFC83D", "#8A4FD8", "#EF6C3C"].forEach((c, i) => { ctx.save(); ctx.globalAlpha = anim(t, 0.5 + i * 0.08, 0.4); ctx.translate(ix + 30 + i * (iw / 6), y + 350); ctx.rotate(-0.5); ctx.fillStyle = c; ctx.fillRect(-8, -40, 16, 70); ctx.beginPath(); ctx.moveTo(-8, -40); ctx.lineTo(0, -56); ctx.lineTo(8, -40); ctx.fill(); ctx.restore(); }); break;
    case "twopics": [0, 1].forEach((i) => { pic(ctx, ix + i * (iw / 2), y + 60, iw / 2 - 14, 220, sk.c, anim(t, 0.3 + i * 0.2, 0.4), "people"); }); text(ctx, "Examiner", ix + iw / 4, y + 330, { size: 22, weight: 700, color: C.soft, align: "center", alpha: a }); text(ctx, "You", ix + iw * 0.75, y + 330, { size: 22, weight: 700, color: sk.c, align: "center", alpha: a }); break;
    case "cards": [0, 1].forEach((i) => { box(ctx, ix + i * (iw / 2), y + 40, iw / 2 - 16, 300, { fill: i ? sk.soft : "#FFF2C8", stroke: null, r: 14, alpha: anim(t, 0.3 + i * 0.2, 0.4) }); ["Name", "Age", "Pet", "Lives", "Likes"].forEach((l, j) => { text(ctx, l + (i ? ": ____" : " ?"), ix + i * (iw / 2) + 20, y + 92 + j * 52, { size: 22, weight: 600, alpha: anim(t, 0.4 + i * 0.2 + j * 0.05, 0.4) }); }); }); break;
    case "strip": for (let i = 0; i < 5; i++) { const px = ix + (i % 3) * (iw / 3), py = y + 30 + Math.floor(i / 3) * 170; pic(ctx, px, py, iw / 3 - 14, 150, sk.c, anim(t, 0.3 + i * 0.12, 0.4), "people"); dot(ctx, px + 20, py + 20, 14, sk.c, i + 1, anim(t, 0.3 + i * 0.12, 0.4), 16); } break;
    case "signs": for (let r = 0; r < 3; r++) { const py = y + 26 + r * 140, al = anim(t, 0.3 + r * 0.2, 0.4); box(ctx, ix, py, iw * 0.44, 112, { fill: r === 1 ? "#E3F5E8" : "#EAF4FF", stroke: r === 1 ? "#A9D8B5" : sk.c, lineWidth: r === 1 ? 2 : 4, r: 12, alpha: al }); lines(ctx, ix + 20, py + 30, iw * 0.44 - 40, 3, 24, al); abcRows(ix + iw * 0.5, py + 24, iw * 0.5, 3, 32, al); } break;
    case "match3": [0, 1, 2].forEach((i) => { const px = ix + i * (iw / 3), al = anim(t, 0.3 + i * 0.15, 0.4); box(ctx, px, y + 26, iw / 3 - 12, 170, { fill: sk.soft, stroke: null, r: 12, alpha: al }); text(ctx, ["A  Ben", "B  Lily", "C  Omar"][i], px + 14, y + 58, { size: 20, weight: 700, color: sk.c, alpha: al }); lines(ctx, px + 14, y + 76, iw / 3 - 40, 5, 22, al); }); nums(y + 228, 7, 31); break;
    case "article3": case "article4": { const n = +kind.slice(-1); box(ctx, ix, y + 24, iw * 0.5, 412, { fill: "#FFF9E6", stroke: null, r: 12, alpha: a }); text(ctx, "My story", ix + 18, y + 60, { size: 24, weight: 700, alpha: a }); lines(ctx, ix + 18, y + 80, iw * 0.5 - 36, 15, 23, a); for (let r = 0; r < 3; r++) { const py = y + 40 + r * 138, al = anim(t, 0.4 + r * 0.15, 0.4); dot(ctx, ix + iw * 0.56, py, 12, sk.c, r + 1, al, 14); lines(ctx, ix + iw * 0.56 + 22, py - 4, iw * 0.4 - 22, 1, 0, al); abcRows(ix + iw * 0.56, py + 34, iw * 0.42, n, 24, al); } break; }
    case "abcd": text(ctx, "Title", ix, y + 50, { size: 24, weight: 700, alpha: a }); lines(ctx, ix, y + 76, iw, 9, 26, a, [1, 3, 4, 6, 8]); ["A  put", "B  set", "C  get", "D  let"].forEach((s, i) => text(ctx, s, ix + i * (iw / 4), y + 360, { size: 24, weight: 700, color: sk.c, alpha: anim(t, 0.6 + i * 0.1, 0.4) })); break;
    case "onegap": text(ctx, "Title", ix, y + 54, { size: 26, weight: 700, alpha: a, color: sk.c }); lines(ctx, ix, y + 84, iw, 11, 30, a, [1, 3, 4, 6, 8, 10]); break;
    case "email3": text(ctx, "Write an email to Sam.", ix, y + 56, { size: 24, weight: 700, alpha: a }); ["ask…", "say which…", "say where…"].forEach((s, i) => { const al = anim(t, 0.3 + i * 0.15, 0.4); dot(ctx, ix + 14, y + 92 + i * 40, 12, sk.c, i + 1, al, 14); text(ctx, s, ix + 38, y + 99 + i * 40, { size: 22, weight: 600, alpha: al }); }); box(ctx, ix, y + 220, iw, 210, { fill: "#FFF9E6", stroke: C.line, r: 12, alpha: a }); text(ctx, "Hi Sam,", ix + 18, y + 256, { size: 24, weight: 700, color: sk.c, alpha: a }); lines(ctx, ix + 18, y + 276, iw - 36, 5, 28, a); break;
    case "mail4": box(ctx, ix, y + 24, iw * 0.6, 220, { fill: "#FFF9E6", stroke: C.line, r: 12, alpha: a }); text(ctx, "From: Jamie", ix + 16, y + 56, { size: 20, weight: 700, alpha: a }); lines(ctx, ix + 16, y + 78, iw * 0.6 - 32, 7, 22, a); ["Great!", "Explain", "Suggest…", "Tell Jamie"].forEach((s, i) => text(ctx, "← " + s, ix + iw * 0.63, y + 66 + i * 50, { size: 22, weight: 700, color: sk.c, alpha: anim(t, 0.4 + i * 0.15, 0.4) })); text(ctx, "Hi Jamie,", ix, y + 288, { size: 24, weight: 700, color: sk.c, alpha: a }); lines(ctx, ix, y + 308, iw, 5, 28, a); break;
    case "choice": ["Article", "Story"].forEach((s, i) => { const px = ix + i * (iw / 2), al = anim(t, 0.3 + i * 0.25, 0.4); box(ctx, px, y + 26, iw / 2 - 14, 200, { fill: i ? sk.soft : "#FFF2C8", stroke: null, r: 14, alpha: al }); text(ctx, s, px + 20, y + 70, { size: 28, weight: 700, color: sk.c, alpha: al }); lines(ctx, px + 20, y + 96, iw / 2 - 54, 5, 24, al); if (!i) text(ctx, "or", ix + iw / 2 - 7, y + 260, { size: 24, weight: 700, color: C.soft, align: "center", alpha: a }); }); lines(ctx, ix, y + 290, iw, 5, 30, a); break;
    case "people8": for (let i = 0; i < 5; i++) { const py = y + 34 + i * 82, al = anim(t, 0.3 + i * 0.08, 0.4); dot(ctx, ix + 14, py + 16, 14, sk.c, i + 1, al, 16); lines(ctx, ix + 38, py, iw * 0.42 - 40, 3, 20, al); } for (let i = 0; i < 8; i++) { const px = ix + iw * 0.48 + (i % 2) * (iw * 0.27), py = y + 26 + Math.floor(i / 2) * 103, al = anim(t, 0.5 + i * 0.05, 0.4); box(ctx, px, py, iw * 0.25, 92, { fill: sk.soft, stroke: null, r: 10, alpha: al }); text(ctx, "ABCDEFGH"[i], px + 10, py + 26, { size: 20, weight: 700, color: sk.c, alpha: al }); lines(ctx, px + 10, py + 40, iw * 0.25 - 20, 3, 17, al); } break;
    case "gapped": lines(ctx, ix, y + 34, iw * 0.46, 15, 27, a, [1, 4, 7, 10, 13]); for (let i = 0; i < 8; i++) { const py = y + 32 + i * 51, al = anim(t, 0.4 + i * 0.06, 0.4); box(ctx, ix + iw * 0.52, py, iw * 0.48, 40, { fill: sk.soft, stroke: null, r: 10, alpha: al }); text(ctx, "ABCDEFGH"[i], ix + iw * 0.52 + 12, py + 27, { size: 20, weight: 700, color: sk.c, alpha: al }); lines(ctx, ix + iw * 0.52 + 38, py + 16, iw * 0.48 - 56, 1, 0, al); } break;
    case "talk": wave(ix, y + 70, iw); for (let r = 0; r < 2; r++) { const py = y + 148 + r * 150, al = anim(t, 0.4 + r * 0.25, 0.4); dot(ctx, ix + 14, py, 14, sk.c, r + 1, al, 16); lines(ctx, ix + 38, py - 4, iw - 80, 1, 0, al); abcRows(ix + 38, py + 40, iw - 60, 3, 32, al); } break;
    case "names8": ["Katie", "Mum", "Oliver", "Grandpa", "Sue"].forEach((d, i) => { const al = anim(t, 0.3 + i * 0.08, 0.4); text(ctx, d, ix, y + 74 + i * 74, { size: 24, weight: 700, color: sk.c, alpha: al }); box(ctx, ix + 110, y + 46 + i * 74, 46, 40, { fill: "#fff", stroke: C.coral, r: 8, alpha: al }); }); for (let i = 0; i < 8; i++) { const py = y + 30 + i * 51, al = anim(t, 0.4 + i * 0.06, 0.4); box(ctx, ix + iw * 0.46, py, iw * 0.54, 40, { fill: sk.soft, stroke: null, r: 10, alpha: al }); text(ctx, "ABCDEFGH"[i], ix + iw * 0.46 + 12, py + 27, { size: 20, weight: 700, color: sk.c, alpha: al }); lines(ctx, ix + iw * 0.46 + 40, py + 16, iw * 0.4, 1, 0, al); } break;
    case "photo": pic(ctx, ix, y + 30, iw, 300, sk.c, a, "people"); box(ctx, ix + iw / 2 - 100, y + 354, 200, 56, { fill: sk.c, stroke: null, r: 28, alpha: anim(t, 0.6, 0.4) }); text(ctx, "1 minute", ix + iw / 2, y + 391, { size: 26, weight: 700, color: "#fff", align: "center", alpha: anim(t, 0.6, 0.4) }); break;
    case "discuss": for (let i = 0; i < 6; i++) pic(ctx, ix + (i % 3) * (iw / 3), y + 26 + Math.floor(i / 3) * 130, iw / 3 - 14, 116, [sk.c, C.green, C.coral][i % 3], anim(t, 0.3 + i * 0.08, 0.4), i % 2 ? "hill" : "people"); [["What do you think?", 0], ["I like this one because…", 1]].forEach(([s, me], i) => { const al = anim(t, 0.8 + i * 0.2, 0.4); box(ctx, me ? ix + iw * 0.3 : ix, y + 300 + i * 68, iw * 0.7, 54, { fill: me ? sk.soft : "#FFF2C8", stroke: null, r: 18, alpha: al }); text(ctx, s, (me ? ix + iw * 0.3 : ix) + 20, y + 335 + i * 68, { size: 22, weight: 600, alpha: al }); }); break;
    case "chat": [["What do you like doing?", 0], ["I like drawing.", 1], ["Who do you play with?", 0], ["My cousin, Mai.", 1]].forEach(([s, me], i) => { box(ctx, me ? ix + iw * 0.3 : ix, y + 40 + i * 80, iw * 0.7, 56, { fill: me ? sk.soft : "#FFF2C8", stroke: null, r: 18, alpha: anim(t, 0.3 + i * 0.2, 0.4) }); text(ctx, s, (me ? ix + iw * 0.3 : ix) + 20, y + 76 + i * 80, { size: 22, weight: 600, alpha: anim(t, 0.3 + i * 0.2, 0.4) }); }); break;
  }
}

// ---------- reusable lists ----------
function cardList(ctx, items, bi, t, A, { x = 80, w = W - 160, y0 = 96, gap = 96, h = 80, color, mark = "num", first = 0 }) {
  items.forEach((it, i) => {
    const on = first + i;
    if (bi < on) return;
    const a = bi === on ? anim(t, 0.1, 0.45) : 1;
    const y = y0 + i * gap + (1 - a) * 16;
    const now = bi === on;
    box(ctx, x, y, w, h, { fill: "#FFFFFF", stroke: now ? color : C.line, lineWidth: now ? 3 : 2, alpha: a });
    if (mark === "num") dot(ctx, x + 42, y + h / 2, 22, color, i + 1, a, 22);
    else if (mark === "warn") { dot(ctx, x + 42, y + h / 2, 22, color, "!", a, 26); }
    else check(ctx, x + 26, y + h / 2 - 14, 30, color, a);
    const ls = wrapNL(ctx, it[0], w - 110, 31, 600);
    if (ls.length * 36 > h + 4) warnings.add(`card too long: ${it[0]}`);
    const lh = 36, ty = y + h / 2 - ((ls.length - 1) * lh) / 2 + 11;
    ls.forEach((l, k) => text(ctx, l, x + 84, ty + k * lh, { size: 31, weight: 600, alpha: a }));
  });
}
const beatsOf = (list, extra = {}) => list.map(([, en, vi]) => ({ en, vi, ...extra }));
function fit(n, top = 96, bottom = SUB_TOP - 8, max = 100) {
  const gap = Math.min(max, (bottom - top) / n);
  return { gap, h: Math.min(84, gap - 12) };
}

// ---------- the lesson ----------
const TEEN_WHO = { ...WHO, B: ["Boy", "Bạn nam"], G: ["Girl", "Bạn nữ"], K: ["Student", "Thí sinh"] };
export function makeLesson(S, level = "Flyers") {
  const sk = SKILL[S.sk], teen = level === "KET" || level === "PET";
  const scenes = [];

  // 1. title
  scenes.push({
    label: null,
    beats: S.intro.map(([en, vi]) => ({ en, vi })),
    draw(ctx, bi, t) {
      const g = bi === 0 ? t : 9;
      cloud(ctx, 210, 150, 1.4, 0.9); cloud(ctx, 1060, 230, 1.1, 0.9); cloud(ctx, 980, 120, 0.7, 0.8);
      const px = 140 + Math.min(1, g / 3) * 160;
      plane(ctx, px, 470 - Math.min(1, g / 3) * 40, 2.2, sk.c);
      const tag = `${level.toUpperCase()} · ${sk.en.toUpperCase()} · PART ${S.n}`;
      ctx.save(); ctx.font = font(22, 700); const w = ctx.measureText(tag).width + 56; ctx.restore();
      box(ctx, W / 2 - w / 2, 150, w, 46, { fill: sk.soft, stroke: null, r: 23, alpha: anim(g, 0.2, 0.6) });
      text(ctx, tag, W / 2, 181, { size: 22, weight: 700, color: sk.c, align: "center", alpha: anim(g, 0.2, 0.6) });
      text(ctx, S.en, W / 2, 290, { size: S.en.length > 30 ? 56 : 66, weight: 700, align: "center", alpha: anim(g, 0.4, 0.7) });
      text(ctx, S.vi, W / 2, 348, { size: 32, weight: 600, color: C.soft, align: "center", alpha: anim(g, 0.7, 0.7) });
    },
  });

  // 2. what the task looks like
  const lookFit = fit(S.look.length, 110, SUB_TOP - 10, 130);
  scenes.push({
    label: "The task · Đề bài",
    beats: beatsOf(S.look),
    draw(ctx, bi, t, A) {
      mock(ctx, S.mock, 60, 96, 520, 460, sk, bi === 0 ? t : 9, level);
      cardList(ctx, S.look, bi, t, A, { x: 610, w: 610, y0: 110, gap: lookFit.gap, h: Math.max(lookFit.h, 96), color: sk.c, mark: "check" });
    },
  });

  // 3. steps
  const stepFit = fit(S.steps.length);
  scenes.push({
    label: "Steps · Các bước",
    beats: [{ en: S.stepsIntro?.[0] ?? "Here are the steps.", vi: S.stepsIntro?.[1] ?? "Đây là các bước làm bài.", after: 0.3 }, ...beatsOf(S.steps)],
    draw(ctx, bi, t, A) { cardList(ctx, S.steps, bi, t, A, { first: 1, gap: stepFit.gap, h: stepFit.h, color: C.green }); },
  });

  // 4. worked example
  const ex = S.ex, dlg = ex.dlg || [];
  const exBeats = [{ en: ex.intro[0], vi: ex.intro[1] }];
  dlg.forEach(([spk, line, vi]) => exBeats.push({ en: line, vi, voice: spk, after: 0.35 }));
  const thinkStart = exBeats.length;
  ex.think.forEach(([, en, vi]) => exBeats.push({ en, vi }));
  exBeats.push({ en: ex.ans[1], vi: ex.ans[2], after: 1.2 });
  scenes.push({
    label: "Example · Ví dụ",
    beats: exBeats,
    draw(ctx, bi, t, A) {
      let y = 84;
      const cs = ex.card && wrapNL(ctx, ex.card, W - 260, 29, 600).length > 3 ? 25 : 29, cl = cs * 1.31;
      const as = wrapNL(ctx, ex.ans[0], W - 330, 28, 700).length > 3 ? 23 : 28, al2 = as * 1.29;
      const need = (ex.card ? wrapNL(ctx, ex.card, W - 260, cs, 600).length * cl + 52 : 0)
        + dlg.reduce((s, [, l]) => s + Math.min(teen ? 3 : 2, wrap(ctx, l, teen ? 715 : 760, 24, 600).length) * 30 + 28, 0) + 26
        + ex.think.reduce((s, [h]) => s + wrap(ctx, h, W - 300, 30, 600).slice(0, 2).length * 36 + 18, 0)
        + wrapNL(ctx, ex.ans[0], W - 330, as, 700).length * al2 + 26;
      const room = SUB_TOP - 84 - 6, sc = Math.min(1, room / need);
      if (sc < 0.78) warnings.add(`example too tall (${sc.toFixed(2)})`);
      ctx.save();
      if (sc < 1) { ctx.translate((W * (1 - sc)) / 2, 84 * (1 - sc)); ctx.scale(sc, sc); }
      if (ex.card) {
        const ls = wrapNL(ctx, ex.card, W - 260, cs, 600);
        const h = ls.length * cl + 36;
        box(ctx, 80, y, W - 160, h, { fill: "#FFFFFF", stroke: sk.c, lineWidth: 3, alpha: anim(t + (bi ? 9 : 0), 0.1, 0.5) });
        ls.forEach((l, i) => text(ctx, l, 110, y + 18 + cl * 0.76 + i * cl, { size: cs, weight: 600, alpha: anim(t + (bi ? 9 : 0), 0.2, 0.5) }));
        y += h + 16;
      }
      dlg.forEach(([spk, line], i) => {
        const on = 1 + i; if (bi < on) return;
        const a = bi === on ? anim(t, 0, 0.35) : 1, right = teen ? spk !== dlg[0][0] : "BGK".includes(spk);
        const all = wrap(ctx, line, teen ? 715 : 760, 24, 600), ls = all.slice(0, teen ? 3 : 2), h = ls.length * 30 + 20;
        if (all.length > ls.length) warnings.add(`dialogue cut: ${line}`);
        const x = right ? W - 80 - 860 : 80;
        box(ctx, x, y, 860, h, { fill: right ? sk.soft : "#FFF2C8", stroke: bi === on ? sk.c : null, lineWidth: 2.5, r: 18, alpha: a });
        text(ctx, (teen ? TEEN_WHO : WHO)[spk][0], x + 18, y + 33, { size: 18, weight: 700, color: C.soft, alpha: a });
        ls.forEach((l, k) => text(ctx, l, x + 120, y + 34 + k * 30, { size: 24, weight: 600, alpha: a }));
        y += h + 8;
      });
      y += 22;
      ex.think.forEach(([h], i) => {
        const on = thinkStart + i; if (bi < on) return;
        const a = bi === on ? anim(t, 0.1, 0.4) : 1;
        dot(ctx, 112, y + 2, 18, C.sun, i + 1, a, 20);
        const ls = wrapNL(ctx, h, W - 300, 30, 600).slice(0, 2);
        ls.forEach((l, k) => text(ctx, l, 146, y + 12 + k * 36, { size: 30, weight: 600, alpha: a }));
        y += ls.length * 36 + 18;
      });
      const ansOn = exBeats.length - 1;
      if (bi >= ansOn) {
        const a = bi === ansOn ? anim(t, 0.1, 0.5) : 1;
        const ls = wrapNL(ctx, ex.ans[0], W - 330, as, 700), h = ls.length * al2 + 26;
        const yy = y + 4;
        box(ctx, 80, yy, W - 160, h, { fill: "#E6F6EA", stroke: C.green, lineWidth: 3, alpha: a });
        text(ctx, "Answer:", 104, yy + 42, { size: 26, weight: 700, color: C.green, alpha: a });
        ls.forEach((l, k) => text(ctx, l, 220, yy + 42 + k * al2, { size: as, weight: 700, alpha: a }));
      }
      ctx.restore();
    },
  });

  // 5. traps and 6. tips
  const tf = fit(S.traps.length), pf = fit(S.tips.length);
  scenes.push({
    label: "Watch out! · Cẩn thận bẫy",
    beats: [{ en: S.trapsIntro?.[0] ?? "Now, watch out for these traps.", vi: S.trapsIntro?.[1] ?? "Bây giờ, hãy cẩn thận với những cái bẫy này.", after: 0.3 }, ...beatsOf(S.traps)],
    draw(ctx, bi, t, A) { cardList(ctx, S.traps, bi, t, A, { first: 1, gap: tf.gap, h: tf.h, color: C.red, mark: "warn" }); },
  });
  scenes.push({
    label: "Tips · Mẹo",
    beats: [{ en: "And here are some tips.", vi: "Và đây là vài mẹo nhỏ.", after: 0.3 }, ...beatsOf(S.tips)],
    draw(ctx, bi, t, A) { cardList(ctx, S.tips, bi, t, A, { first: 1, gap: pf.gap, h: pf.h, color: C.green, mark: "check" }); },
  });

  // 7. your turn
  const tr = S.try, tdlg = tr.dlg || [];
  const tryBeats = [{ en: tr.ask[0], vi: tr.ask[1], after: 0.4 }];
  tdlg.forEach(([spk, line, vi]) => tryBeats.push({ en: line, vi, voice: spk, after: 0.35 }));
  tryBeats.push({ hold: 5 });
  tryBeats.push({ en: tr.answer[0], vi: tr.answer[1], after: 1.2 });
  const holdAt = tryBeats.length - 2, ansAt = tryBeats.length - 1;
  scenes.push({
    label: "Your turn · Đến lượt em",
    beats: tryBeats,
    draw(ctx, bi, t, A, T) {
      const a0 = bi === 0 ? anim(t, 0.1, 0.5) : 1;
      const qs = wrapNL(ctx, tr.q, W - 420, 30, 700).length > 3 ? 25 : 30, ql = qs * 1.33, ls = wrapNL(ctx, tr.q, W - 420, qs, 700);
      ls.forEach((l, k) => text(ctx, l, 90, 116 + k * ql, { size: qs, weight: 700, alpha: a0 }));
      let y = 116 + ls.length * ql + 6;
      if (y + (tdlg.length ? 26 : 0) + tr.o.length * 76 - 14 > SUB_TOP) warnings.add("your turn too tall: " + tr.q);
      if (tdlg.length && bi >= 1) {
        const heard = Math.min(bi, tdlg.length);
        text(ctx, `Listening… (${heard}/${tdlg.length})`, 90, y + 4, { size: 22, weight: 600, color: sk.c });
        y += 26;
      }
      tr.o.forEach((o, i) => {
        const a = anim(t + (bi ? 9 : 0), 0.3 + i * 0.15, 0.4);
        const ok = bi >= ansAt && i === tr.a, dim = bi >= ansAt && i !== tr.a;
        const yy = y + i * 76;
        box(ctx, 90, yy, W - 520, 62, { fill: ok ? "#E6F6EA" : "#FFFFFF", stroke: ok ? C.green : C.line, lineWidth: ok ? 3 : 2, alpha: a * (dim ? 0.55 : 1) });
        dot(ctx, 126, yy + 31, 19, ok ? C.green : sk.c, "ABCD"[i], a * (dim ? 0.55 : 1), 20);
        const ol = wrap(ctx, o, W - 640, 25, 600);
        if (ol.length > 2) warnings.add(`option too long: ${o}`);
        ol.slice(0, 2).forEach((l, k) => text(ctx, l, 160, yy + (ol.length > 1 ? 26 : 40) + k * 27, { size: ol.length > 1 ? 22 : 25, weight: 600, alpha: a * (dim ? 0.55 : 1) }));
        if (ok) check(ctx, W - 480, yy + 16, 30, C.green, anim(t, 0.2, 0.4));
      });
      // timer
      const cx = W - 200, cy = 300;
      if (bi === holdAt) {
        const left = Math.max(1, Math.ceil(T - t));
        ctx.save(); ctx.lineWidth = 12;
        ctx.beginPath(); ctx.arc(cx, cy, 90, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, 90, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - t / T)); ctx.strokeStyle = sk.c; ctx.lineCap = "round"; ctx.stroke(); ctx.restore();
        text(ctx, String(left), cx, cy + 28, { size: 80, weight: 700, color: sk.c, align: "center" });
        text(ctx, "Think!", cx, cy + 150, { size: 32, weight: 700, align: "center" });
        text(ctx, "Em hãy tự chọn nhé", cx, cy + 186, { size: 22, weight: 600, color: C.soft, align: "center" });
      } else if (bi < holdAt) {
        plane(ctx, cx, cy, 2.4, sk.c);
      } else {
        check(ctx, cx - 60, cy - 60, 120, C.green, anim(t, 0.1, 0.5));
      }
    },
  });

  // 8. end
  scenes.push({
    label: null,
    beats: [{ en: S.outro?.[0] ?? `Well done! Now practise ${sk.en} Part ${S.n} on our website. See you next time!`, say: S.outro?.[0] ?? `Well done! Now practise ${sk.en} Part ${S.n} on the website. See you next time!`, vi: S.outro?.[1] ?? `Giỏi lắm! Bây giờ hãy luyện ${sk.vi} Part ${S.n} trên website ${BRAND} nhé. Hẹn gặp lại!`, after: 2.5 }],
    draw(ctx, bi, t) {
      text(ctx, "Remember · Ghi nhớ", W / 2, 116, { size: 32, weight: 700, align: "center", color: sk.c, alpha: anim(t, 0.1, 0.5) });
      S.recap.forEach((r, i) => {
        const a = anim(t, 0.4 + i * 0.3, 0.5);
        box(ctx, 170, 146 + i * 78, W - 340, 62, { fill: "#FFFFFF", stroke: C.line, alpha: a, r: 16 });
        check(ctx, 196, 162 + i * 78, 28, C.green, a);
        if (wrap(ctx, r, W - 340 - 100, 26, 600).length > 1) warnings.add(`recap too long: ${r}`);
        text(ctx, r, 244, 187 + i * 78, { size: 26, weight: 600, alpha: a });
      });
      const y = 146 + S.recap.length * 78 + 40;
      text(ctx, "Luyện thêm trên website", W / 2, y + 10, { size: 26, color: C.soft, align: "center", alpha: anim(t, 1.4, 0.5) });
      text(ctx, BRAND, W / 2, y + 66, { size: 52, weight: 700, color: C.sky, align: "center", alpha: anim(t, 1.7, 0.5) });
      text(ctx, "Bài giảng do AI soạn, giọng đọc AI (Microsoft) · không phải tài liệu chính thức của Cambridge", W / 2, y + 116, { size: 18, color: C.soft, align: "center", alpha: anim(t, 2.2, 0.5) });
    },
  });

  return {
    id: S.id,
    ...(teen ? { voices: TEEN_VOICES, who: TEEN_WHO } : {}),
    scenes,
    frame(ctx, { scene, bi, t, T, beat, time, total }) {
      header(ctx, sk, scene.label, time, total, level);
      scene.draw(ctx, bi, t, beat.audioDur ?? T, T);
      fade(ctx, bi, t);
    },
  };
}
