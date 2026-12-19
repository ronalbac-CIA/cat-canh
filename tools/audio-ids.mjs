// Mã file cho từng đoạn nghe — phải giống hàm scriptsOf() trong app.js.
import crypto from "node:crypto";
export function scriptsOf(d) {
  const out = [];
  (d.tests || []).forEach(t => (t.ls || []).forEach((p, i) => {
    if (p.script) out.push([`${t.id}-ls${i + 1}`, p.script]);
    (p.qs || []).forEach((q, j) => { if (q.script) out.push([`${t.id}-ls${i + 1}-${j + 1}`, q.script]); });
  }));
  (d.lessons || []).forEach(l => {
    if (l.example.say) out.push([`l-${l.id}-ex`, l.example.say]);
    l.try.forEach((q, j) => { if (q.say) out.push([`l-${l.id}-${j + 1}`, q.say]); });
  });
  return out;
}
export const hashOf = script => crypto.createHash("md5").update(JSON.stringify(script)).digest("hex").slice(0, 10);
