// Usage: node sheet.mjs <id> — tiles the stills of a lesson into contact sheets (12 per sheet) for a quick look.
import { createCanvas, loadImage } from "@napi-rs/canvas";
import fs from "node:fs";
import path from "node:path";

const dir = path.join("C:/Users/bacth/YLE-Video", process.argv[2], "stills");
const files = fs.readdirSync(dir).filter((f) => /^\d\d-\d\d\.png$/.test(f)).sort();
const cw = 640, ch = 360, cols = 3, per = 12;
for (let s = 0; s * per < files.length; s++) {
  const part = files.slice(s * per, s * per + per);
  const rows = Math.ceil(part.length / cols);
  const cv = createCanvas(cols * cw, rows * ch), ctx = cv.getContext("2d");
  for (const [i, f] of part.entries()) {
    ctx.drawImage(await loadImage(path.join(dir, f)), (i % cols) * cw, Math.floor(i / cols) * ch, cw, ch);
    ctx.fillStyle = "#000"; ctx.fillRect((i % cols) * cw, Math.floor(i / cols) * ch, 70, 24);
    ctx.fillStyle = "#fff"; ctx.font = "18px sans-serif"; ctx.fillText(f.slice(0, 5), (i % cols) * cw + 6, Math.floor(i / cols) * ch + 18);
  }
  const out = path.join(dir, `sheet-${s + 1}.png`);
  fs.writeFileSync(out, cv.toBuffer("image/png"));
  console.log(out);
}
