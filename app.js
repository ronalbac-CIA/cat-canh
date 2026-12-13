{
// ---------- Dữ liệu & tiện ích ----------
// Mỗi trình độ có bộ dữ liệu riêng: window.FLY (Flyers), window.MOV (Movers).
let LV, D, TESTS, VOC, GR, LS, PLAN, TIPS, VID, SK, INFO, BEST, PLANS;
const app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
const norm = s => String(s ?? '').toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?;:"]/g, '').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
const same = (v, list) => (Array.isArray(list) ? list : [list]).some(a => norm(a) === norm(v));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const paras = t => t.split(/\n\s*\n/).map(x => `<p>${x.replace(/\n/g, '<br>')}</p>`).join('');
let UID = 0;

// ---------- Lưu tiến độ (trên máy của bé) ----------
const KEY = 'bebaycao.v1';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.best = S.best || {}; S.known = S.known || {}; S.plan = S.plan || {}; S.lv = S.lv || {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (window.cloudPush) window.cloudPush(); };
const keep = (k, s, m) => { const o = BEST[k]; if (!o || s / m >= o.s / o.m) { BEST[k] = { s, m }; save(); } };

// ---------- Giọng đọc tiếng Anh (Web Speech) ----------
const VO = { M: { sex: 'm', pitch: .9 }, W: { sex: 'f', pitch: 1.05 }, B: { sex: 'm', pitch: 1.35 }, G: { sex: 'f', pitch: 1.4 }, N: { sex: 'f', pitch: 1 }, E: { sex: 'f', pitch: 1 } };
const T = {
  ok: 'speechSynthesis' in window, voices: [], rate: .92, tok: 0,
  load() { if (this.ok) this.voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); },
  pick(sex) {
    const male = /\bmale\b|george|david|mark|daniel|ryan|guy|thomas|james|alex|fred|arthur|oliver|tony|eric|brian|christopher|roger|aaron|rishi|william/i;
    const fem = /female|hazel|susan|zira|libby|sonia|kate|serena|samantha|karen|moira|tessa|jenny|aria|emma|michelle|victoria|martha|fiona|catherine|nicky|ava|allison|natasha|clara|maisie|sara|ana\b/i;
    const gb = this.voices.filter(v => /GB/i.test(v.lang)), pool = gb.length ? gb : this.voices;
    const want = sex === 'm' ? v => male.test(v.name) && !fem.test(v.name) : v => fem.test(v.name);
    return pool.find(want) || this.voices.find(want) || pool[0] || null;
  },
  say(lines, o = {}) {
    this.stop(); const tok = ++this.tok;
    if (!this.ok || !lines.length) { o.onEnd && o.onEnd(); return; }
    if (!this.voices.length) this.load();
    lines.forEach(([sp, text], i) => {
      const c = VO[sp] || VO.N;
      const u = new SpeechSynthesisUtterance(String(text).replace(/\b[A-Z](?:-[A-Z])+\b/g, m => m.split('-').join(', ')));
      const v = this.pick(c.sex);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
      u.pitch = c.pitch; u.rate = this.rate;
      u.onstart = () => { if (tok === this.tok && o.onLine) o.onLine(i); };
      if (i === lines.length - 1) u.onend = u.onerror = () => { if (tok === this.tok && o.onEnd) o.onEnd(); };
      speechSynthesis.speak(u);
    });
  },
  word(w) { this.rate = .85; this.say([['N', w]]); },
  stop() { this.tok++; if (this.ok) speechSynthesis.cancel(); }
};
if (T.ok) { T.load(); speechSynthesis.addEventListener?.('voiceschanged', () => T.load()); }

const ICON = {
  spk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  shield: f => `<svg class="sh${f ? ' f' : ''}" viewBox="0 0 24 28" aria-hidden="true"><path d="M12 1 22 5v8c0 7-4.5 11.5-10 14C6.5 24.5 2 20 2 13V5z"/></svg>`
};

// ---------- Trình phát lời thoại ----------
const NAMES = { M: 'Man', W: 'Woman', B: 'Boy', G: 'Girl', N: 'Narrator', E: 'Examiner' };
function player(lines, label = 'Nghe bài', who = {}) {
  const box = el(`<div class="player">
    <button class="btn play" type="button">▶ ${esc(label)}</button>
    <button class="btn ghost stop" type="button" hidden>■ Dừng</button>
    <label class="slow"><input type="checkbox"> Đọc chậm</label>
    <span class="count">Nên nghe 2 lần</span>
    <button class="link tx" type="button">Xem lời thoại</button>
    <ol class="script" hidden>${lines.map(([sp, t]) => `<li><b>${esc(who[sp] || NAMES[sp] || sp)}:</b> ${esc(t)}</li>`).join('')}</ol>
    ${T.ok ? '' : '<p class="warn">Trình duyệt này chưa đọc được tiếng Anh. Hãy mở bằng Chrome, Edge hoặc Safari, hoặc nhờ bố mẹ đọc lời thoại.</p>'}
  </div>`);
  let n = 0;
  const play = $('.play', box), stop = $('.stop', box), rows = $$('.script li', box), tx = $('.tx', box), sc = $('.script', box);
  const idle = () => { play.hidden = false; stop.hidden = true; rows.forEach(x => x.classList.remove('now')); };
  play.onclick = () => {
    T.rate = $('.slow input', box).checked ? .72 : .92; play.hidden = true; stop.hidden = false;
    T.say(lines, { onLine: i => rows.forEach((x, j) => x.classList.toggle('now', j === i)), onEnd: () => { idle(); n++; $('.count', box).textContent = `Đã nghe ${n} lần` + (n < 2 ? ' · nghe thêm 1 lần nữa' : ' ✓'); } });
  };
  stop.onclick = () => { T.stop(); idle(); };
  tx.onclick = () => { sc.hidden = !sc.hidden; tx.textContent = sc.hidden ? 'Xem lời thoại' : 'Ẩn lời thoại'; };
  box.showScript = () => { sc.hidden = false; tx.textContent = 'Ẩn lời thoại'; };
  return box;
}
const say1 = (txt, sp = 'E') => { T.rate = .9; T.say([[sp, txt]]); };

// ---------- Chấm điểm ----------
function grade(rows) {
  let s = 0;
  rows.forEach(r => {
    r.node.classList.remove('ok', 'bad'); $('.fix', r.node)?.remove();
    r.node.classList.add(r.ok ? 'ok' : 'bad');
    if (r.ok) s++; else r.node.insertAdjacentHTML('beforeend', `<span class="fix">Đáp án: ${esc(r.answer)}</span>`);
  });
  return { s, m: rows.length };
}
const starsOf = p => p >= .9 ? 3 : p >= .7 ? 2 : p >= .4 ? 1 : 0;
const banner = (s, m) => {
  const st = starsOf(m ? s / m : 0);
  return `<div class="result r${st}" role="status"><b>${s}/${m}</b><span class="stars" aria-label="${st} sao">${'★'.repeat(st)}<i>${'★'.repeat(3 - st)}</i></span><span>${['Cố lên! Xem lại các câu sai nhé.', 'Khá rồi! Ôn lại vài câu nữa nhé.', 'Giỏi quá!', 'Xuất sắc!'][st]}</span></div>`;
};
const shieldsOf = p => p >= .9 ? 5 : p >= .75 ? 4 : p >= .6 ? 3 : p >= .4 ? 2 : 1;
const shields = n => `<span class="shields" aria-label="${n} trên 5 khiên">${[1, 2, 3, 4, 5].map(i => ICON.shield(i <= n)).join('')}</span>`;

const sel = (opts, i, lab) => `<select data-i="${i}" aria-label="${esc(lab || 'Câu ' + i)}"><option value="">…</option>${opts.map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}</select>`;
const txt = (i, cls = '') => `<input type="text" class="txt ${cls}" data-i="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu ${i}">`;

// ---------- Vẽ tranh bằng hình ----------
function scene(sc, cls = '') {
  return `<div class="scene bg-${sc.bg} ${cls}">${sc.items.map(it => {
    if (it.shape) return `<div class="shape ${it.shape}" style="left:${it.x}%;top:${it.y}%;width:${it.w}%;height:${it.h}%"></div>`;
    const st = `left:${it.x}%;top:${it.y}%;font-size:${it.s || 1}em`;
    const inner = `<span class="fig">${esc(it.pic)}</span>${it.p ? `<span class="prop">${esc(it.p)}</span>` : ''}<span class="badge"></span>`;
    return it.id ? `<button type="button" class="it" data-id="${esc(it.id)}" style="${st}" aria-label="${esc(it.lb || it.id)}">${inner}</button>` : `<span class="it deco" style="${st}" aria-hidden="true">${inner}</span>`;
  }).join('')}</div>`;
}

// ---------- Các dạng bài ----------
const R = {
  // R&W Part 1
  definitions(p) {
    const bare = w => w.replace(/^(an?|the) /, '');
    const words = p.bank.map(b => b.w).sort((a, b) => bare(a).localeCompare(bare(b)));
    const node = el(`<div>
      <div class="bank">${p.bank.map(b => `<span class="chip"><i>${esc(b.pic)}</i>${esc(b.w)}</span>`).join('')}</div>
      <ol class="qs">
        <li class="ex"><span class="no">0</span><span class="qt">${esc(p.example.q)} <u class="filled">${esc(p.example.a)}</u> <em class="extag">Ví dụ</em></span></li>
        ${p.qs.map((q, i) => `<li><span class="no">${i + 1}</span><span class="qt">${esc(q.q)} ${sel(words, i + 1)}</span></li>`).join('')}
      </ol></div>`);
    const lis = $$('.qs li:not(.ex)', node);
    return { el: node, check: () => grade(p.qs.map((q, i) => ({ node: lis[i], ok: $('select', lis[i]).value === q.a, answer: q.a }))) };
  },
  // R&W Part 2
  dialogue(p) {
    const L = Object.keys(p.options);
    const node = el(`<div class="dlg">
      <div class="opts">${L.map(k => `<div class="opt${k === p.example.a ? ' used' : ''}"><b>${k}</b><span>${esc(p.options[k])}</span></div>`).join('')}</div>
      <ol class="qs">
        <li class="ex"><span class="no">0</span><div><p><b>${esc(p.a)}:</b> ${esc(p.example.q)}</p><p><b>${esc(p.b)}:</b> <u class="filled">${p.example.a}</u> <em class="extag">Ví dụ</em></p></div></li>
        ${p.qs.map((q, i) => `<li><span class="no">${i + 1}</span><div><p><b>${esc(p.a)}:</b> ${esc(q.q)}</p><p><b>${esc(p.b)}:</b> ${sel(L, i + 1)}</p></div></li>`).join('')}
      </ol></div>`);
    const lis = $$('.qs li:not(.ex)', node);
    return { el: node, check: () => grade(p.qs.map((q, i) => ({ node: lis[i], ok: $('select', lis[i]).value === q.a, answer: `${q.a} – ${p.options[q.a]}` }))) };
  },
  // Movers R&W Part 2: mỗi câu chọn A, B hoặc C
  dialogueabc(p) {
    const u = ++UID;
    const opts = (o, i, ex) => `<div class="abcopts">${o.map((t, j) => ex
      ? `<span class="abco${j === ex.a ? ' on' : ''}"><b>${'ABC'[j]}</b> ${esc(t)}</span>`
      : `<label class="abco"><input type="radio" name="d${u}_${i}" value="${j}"><b>${'ABC'[j]}</b> ${esc(t)}</label>`).join('')}</div>`;
    const node = el(`<div class="dlg"><ol class="qs">
      <li class="ex"><span class="no">0</span><div><p><b>${esc(p.a)}:</b> ${esc(p.example.q)}</p><p><b>${esc(p.b)}:</b> <em class="extag">Ví dụ</em></p>${opts(p.example.o, 0, p.example)}</div></li>
      ${p.qs.map((q, i) => `<li><span class="no">${i + 1}</span><div><p><b>${esc(p.a)}:</b> ${esc(q.q)}</p><p><b>${esc(p.b)}:</b></p>${opts(q.o, i)}</div></li>`).join('')}
    </ol></div>`);
    const lis = $$('.qs li:not(.ex)', node);
    return { el: node, check: () => grade(p.qs.map((q, i) => { const v = $('input:checked', lis[i]); return { node: lis[i], ok: !!v && +v.value === q.a, answer: `${'ABC'[q.a]} – ${q.o[q.a]}` }; })) };
  },
  // Movers R&W Part 6: nhìn tranh, hoàn thành câu, trả lời câu hỏi, tự viết câu
  picwrite(p) {
    const fill = (q, inner) => esc(q).replace('___', inner);
    const node = el(`<div>
      <figure class="panel big bg-${p.pic.bg}"><div class="pe">${esc(p.pic.s)}</div><figcaption>${esc(p.pic.vi)}</figcaption></figure>
      <h3 class="ttl">Hoàn thành câu</h3>
      <ol class="qs pw">
        <li class="ex"><span class="no">VD</span><span class="qt">${fill(p.ex.q, `<u class="filled">${esc(p.ex.a)}</u>`)}</span></li>
        ${p.comp.map((q, i) => `<li><span class="no">${i + 1}</span><span class="qt">${fill(q.q, txt(i + 1, 'mid'))}</span></li>`).join('')}
      </ol>
      <h3 class="ttl">Trả lời câu hỏi</h3>
      <ol class="qs pw" start="${p.comp.length + 1}">${p.ans.map((q, i) => `<li><span class="no">${p.comp.length + i + 1}</span><span class="qt"><span lang="en">${esc(q.q)}</span><br>${txt(p.comp.length + i + 1, 'long')}</span></li>`).join('')}</ol>
      <h3 class="ttl">Tự viết ${p.free} câu về bức tranh</h3>
      <ol class="qs pw free">${Array.from({ length: p.free }, (_, i) => `<li><span class="no">${p.comp.length + p.ans.length + i + 1}</span><span class="qt">${txt(p.comp.length + p.ans.length + i + 1, 'long')}</span></li>`).join('')}</ol>
      <details class="samplebox" hidden><summary>Xem câu mẫu</summary><ul>${p.samples.map(s => `<li lang="en">${esc(s)}</li>`).join('')}</ul></details>
    </div>`);
    const words = v => (v.match(/[A-Za-z']+/g) || []);
    return { el: node, check: () => {
      $('.samplebox', node).hidden = false;
      const rows = [];
      $$('.qs.pw:not(.free) li:not(.ex)', node).forEach((li, i) => {
        const v = $('input', li).value;
        if (i < p.comp.length) rows.push({ node: li, ok: same(v, p.comp[i].a), answer: p.comp[i].a[0] });
        else { const q = p.ans[i - p.comp.length], n = norm(v); rows.push({ node: li, ok: words(v).length >= 1 && q.k.some(k => n.includes(norm(k))), answer: q.a }); }
      });
      $$('.qs.free li', node).forEach(li => { const n = words($('input', li).value).length; rows.push({ node: li, ok: n >= 4, answer: 'viết một câu đủ ý, từ 4 từ trở lên (xem câu mẫu)' }); });
      return grade(rows);
    } };
  },
  // R&W Part 3
  storygap(p) {
    const u = ++UID, words = p.bank.map(b => b.w);
    const html = esc(p.text).replace(/\{(\d+)\}/g, (m, k) => k === '0' ? `<span class="gap ex"><b>0</b> <u>${esc(p.ex)}</u></span>` : `<span class="gap"><b>${k}</b> ${sel(words, k)}</span>`);
    const node = el(`<div>
      <div class="bank">${p.bank.map(b => `<span class="chip"><i>${esc(b.pic)}</i>${esc(b.w)}</span>`).join('')}</div>
      <div class="story">${paras(html)}</div>
      <fieldset class="titleq"><legend><b>6</b> Chọn tên hay nhất cho câu chuyện</legend>
        ${p.titles.map((t, i) => `<label class="radio"><input type="radio" name="tq${u}" value="${i}"> ${esc(t)}</label>`).join('')}
      </fieldset></div>`);
    return { el: node, check: () => {
      const rows = $$('.gap:not(.ex)', node).map((g, i) => ({ node: g, ok: $('select', g).value === p.ans[i], answer: p.ans[i] }));
      const tq = $('.titleq', node), v = $('input:checked', tq);
      rows.push({ node: tq, ok: !!v && +v.value === p.title, answer: p.titles[p.title] });
      return grade(rows);
    } };
  },
  // R&W Part 4
  mcqcloze(p) {
    const html = esc(p.text).replace(/\{(\d+)\}/g, (m, k) => { const g = p.gaps[k]; return k === '0' ? `<span class="gap ex"><b>0</b> <u>${esc(g.o[g.a])}</u></span>` : `<span class="gap"><b>${k}</b> ${sel(g.o, k)}</span>`; });
    const node = el(`<div><h3 class="ttl">${esc(p.title)}</h3><div class="story">${paras(html)}</div></div>`);
    return { el: node, check: () => grade($$('.gap:not(.ex)', node).map((g, i) => { const G = p.gaps[i + 1]; return { node: g, ok: $('select', g).value === G.o[G.a], answer: G.o[G.a] }; })) };
  },
  // R&W Part 5
  complete(p) {
    const fill = (q, inner) => esc(q).replace('___', inner);
    const node = el(`<div><h3 class="ttl"><span class="tpic">${esc(p.pic || '')}</span> ${esc(p.title)}</h3><div class="story">${paras(esc(p.story))}</div>
      <ol class="qs">
        <li class="ex"><span class="no">0</span><span class="qt">${fill(p.ex.q, `<u class="filled">${esc(p.ex.a)}</u>`)} <em class="extag">Ví dụ</em></span></li>
        ${p.qs.map((q, i) => `<li><span class="no">${i + 1}</span><span class="qt">${fill(q.q, txt(i + 1, 'mid'))}</span></li>`).join('')}
      </ol></div>`);
    const lis = $$('.qs li:not(.ex)', node);
    return { el: node, check: () => grade(p.qs.map((q, i) => ({ node: lis[i], ok: same($('input', lis[i]).value, q.a), answer: q.a[0] }))) };
  },
  // R&W Part 6
  onegap(p) {
    const html = esc(p.text).replace(/\{(\d+)\}/g, (m, k) => k === '0' ? `<span class="gap ex"><b>0</b> <u>${esc(p.ex)}</u></span>` : `<span class="gap"><b>${k}</b> ${txt(k, 'short')}</span>`);
    const node = el(`<div><div class="story letter">${paras(html)}</div></div>`);
    return { el: node, check: () => grade($$('.gap:not(.ex)', node).map((g, i) => ({ node: g, ok: same($('input', g).value, p.ans[i]), answer: p.ans[i][0] }))) };
  },
  // R&W Part 7
  write(p) {
    const u = ++UID;
    const CH = ['Câu chuyện nói về cả 3 bức tranh', 'Dùng thì quá khứ (was, went, played…)', 'Viết hoa đầu câu, cuối câu có dấu chấm', 'Đã đọc lại và sửa lỗi chính tả'];
    const node = el(`<div>
      <div class="panels">${p.pics.map((x, i) => `<figure class="panel bg-${x.bg}"><span class="pn">${i + 1}</span><div class="pe">${esc(x.s)}</div><figcaption>${esc(x.vi)}</figcaption></figure>`).join('')}</div>
      <label class="lab" for="story${u}">Câu chuyện của em</label>
      <textarea id="story${u}" rows="6" placeholder="Viết từ 20 từ trở lên…"></textarea>
      <p class="wc">0 từ</p>
      <div class="selfcheck" hidden>
        <p><b>Em tự kiểm tra</b> — đánh dấu rồi bấm Kiểm tra lần nữa để tính điểm:</p>
        ${CH.map((c, i) => `<label class="radio"><input type="checkbox" value="${i}"> ${c}</label>`).join('')}
        <details><summary>Xem bài mẫu</summary><p class="sample">${esc(p.sample)}</p></details>
      </div></div>`);
    const ta = $('textarea', node), wc = $('.wc', node);
    const count = () => (ta.value.match(/[A-Za-z']+/g) || []).length;
    ta.addEventListener('input', () => { const n = count(); wc.textContent = `${n} từ` + (n >= 20 ? ' ✓' : ` · cần thêm ${20 - n} từ`); wc.classList.toggle('good', n >= 20); });
    return { el: node, check: () => {
      $('.selfcheck', node).hidden = false;
      const n = count(), ticks = $$('.selfcheck input:checked', node).length;
      ta.classList.toggle('bad', n < 20); ta.classList.toggle('ok', n >= 20);
      return { s: (n >= 20 ? 1 : 0) + ticks, m: 5 };
    } };
  },

  // Listening Part 1
  lines(p) {
    const asg = { [p.ex]: p.ans[p.ex] }; let cur = null;
    const lb = id => (p.scene.items.find(x => x.id === id) || {}).lb || id;
    const graded = p.names.filter(n => n !== p.ex && p.ans[n]);
    const node = el(`<div>
      <div class="names">${p.names.map(n => `<button type="button" class="name${n === p.ex ? ' ex' : ''}" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div>
      ${scene(p.scene, 'tap')}
      <p class="hint">Chạm vào một tên, rồi chạm vào người trong tranh. ${esc(p.ex)} là ví dụ. Chạm lại vào tên để gỡ.</p>
      <ul class="keys" hidden>${graded.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>`);
    node.prepend(player(p.script, 'Nghe', p.who));
    const paint = () => {
      $$('.it[data-id]', node).forEach(b => { const n = Object.keys(asg).find(k => asg[k] === b.dataset.id); $('.badge', b).textContent = n || ''; b.classList.toggle('has', !!n); });
      $$('.name', node).forEach(b => { b.classList.toggle('on', b.dataset.n === cur); b.classList.toggle('done', !!asg[b.dataset.n]); });
    };
    node.addEventListener('click', e => {
      const nb = e.target.closest('.name'), it = e.target.closest('.it[data-id]');
      if (nb) { const n = nb.dataset.n; if (n === p.ex) return; delete asg[n]; cur = cur === n ? null : n; paint(); }
      else if (it && cur) {
        const id = it.dataset.id; if (id === p.ans[p.ex]) return;
        for (const k in asg) if (asg[k] === id) delete asg[k];
        asg[cur] = id; cur = null; paint();
      }
    });
    paint();
    return { el: node, check: () => {
      $('.keys', node).hidden = false;
      return grade(graded.map((n, i) => ({ node: $$('.keys li', node)[i], ok: asg[n] === p.ans[n], answer: lb(p.ans[n]) })));
    } };
  },
  // Listening Part 2
  notes(p) {
    const node = el(`<div><div class="form"><h3>${esc(p.title)}</h3>
      <div class="frow ex"><span>${esc(p.ex.l)}</span><u>${esc(p.ex.v)}</u></div>
      ${p.f.map((f, i) => `<label class="frow"><span><b>${i + 1}</b> ${esc(f.l)}</span><span class="gap">${txt(i + 1, 'mid')}${f.post ? ` <span>${esc(f.post)}</span>` : ''}</span></label>`).join('')}
    </div></div>`);
    node.prepend(player(p.script, 'Nghe', p.who));
    return { el: node, check: () => grade($$('.frow:not(.ex)', node).map((r, i) => ({ node: r, ok: same($('input', r).value, p.f[i].a), answer: p.f[i].a[0] }))) };
  },
  // Listening Part 3
  matchpics(p) {
    const L = Object.keys(p.pics);
    const node = el(`<div>
      <div class="picgrid">${L.map(k => `<div class="pcard"><b>${k}</b><span class="pp">${esc(p.pics[k].pic)}</span><small>${esc(p.pics[k].l)}</small></div>`).join('')}</div>
      <ol class="qs people">${p.people.map(n => n === p.ex
        ? `<li class="ex"><span class="pname">${esc(n)}</span><u class="filled">${p.ans[n]}</u> <em class="extag">Ví dụ</em></li>`
        : `<li><span class="pname">${esc(n)}</span>${sel(L, n, n)}</li>`).join('')}</ol></div>`);
    node.prepend(player(p.script, 'Nghe', p.who));
    const rows = p.people.filter(n => n !== p.ex);
    const lis = $$('.people li:not(.ex)', node);
    return { el: node, check: () => grade(rows.map((n, i) => ({ node: lis[i], ok: $('select', lis[i]).value === p.ans[n], answer: `${p.ans[n]} (${p.pics[p.ans[n]].l})` }))) };
  },
  // Listening Part 4
  mcqpics(p) {
    const u = ++UID;
    const node = el(`<div class="mqs">${p.qs.map((q, i) => `<div class="mq" data-i="${i}">
      <p class="mqt"><span class="no">${i + 1}</span> ${esc(q.q)}</p>
      <div class="pslot"></div>
      <div class="three">${q.o.map((o, j) => `<label class="pick"><input type="radio" name="m${u}_${i}" value="${j}"><span class="pp${/^[A-Z0-9]+$/.test(o.pic) ? ' word' : ''}">${esc(o.pic)}</span><span class="abc">${'ABC'[j]}</span><small>${esc(o.l)}</small></label>`).join('')}</div>
    </div>`).join('')}</div>`);
    $$('.mq', node).forEach((m, i) => $('.pslot', m).append(player(p.qs[i].script, `Nghe câu ${i + 1}`, p.qs[i].who)));
    return { el: node, check: () => grade(p.qs.map((q, i) => { const m = $$('.mq', node)[i], v = $('input:checked', m); return { node: m, ok: !!v && +v.value === q.a, answer: `${'ABC'[q.a]} – ${q.o[q.a].l}` }; })) };
  },
  // Listening Part 5
  colour(p) {
    const COLS = [['red', '#e53935'], ['blue', '#1e88e5'], ['green', '#43a047'], ['yellow', '#fdd835'], ['orange', '#fb8c00'], ['purple', '#8e24aa'], ['pink', '#f06292'], ['brown', '#8d5a3b'], ['grey', '#9e9e9e'], ['black', '#222222']];
    const hex = Object.fromEntries(COLS);
    const st = { [p.ex.id]: { c: p.ex.c } }; let cur = null;
    const node = el(`<div>
      ${scene(p.scene, 'tap paint')}
      <div class="tools">
        <p class="cur">Chạm vào một đồ vật trong tranh để tô màu hoặc viết chữ.</p>
        <div class="sw" role="group" aria-label="Chọn màu">${COLS.map(([k, h]) => `<button type="button" class="swatch" data-c="${k}" style="--c:${h}"><i></i>${k}</button>`).join('')}<button type="button" class="swatch none" data-c=""><i></i>xóa</button></div>
        <label class="wr">Viết chữ lên đồ vật: <input type="text" class="txt short" maxlength="12" autocomplete="off" spellcheck="false" disabled></label>
      </div>
      <ul class="keys" hidden>${p.tasks.map(t => `<li>${t.c ? 'Tô màu' : 'Viết lên'} ${esc(t.d)}</li>`).join('')}</ul></div>`);
    node.prepend(player(p.script, 'Nghe', p.who));
    const inp = $('.wr input', node);
    const paint = () => $$('.it[data-id]', node).forEach(b => {
      const s = st[b.dataset.id] || {};
      b.classList.toggle('col', !!s.c); b.style.setProperty('--c', hex[s.c] || 'transparent');
      $('.badge', b).textContent = s.w || ''; b.classList.toggle('has', !!s.w); b.classList.toggle('on', b.dataset.id === cur);
    });
    node.addEventListener('click', e => {
      const it = e.target.closest('.it[data-id]'), sw = e.target.closest('.swatch');
      if (it) {
        const id = it.dataset.id;
        if (id === p.ex.id) { $('.cur', node).textContent = 'Đây là câu ví dụ (đã tô sẵn).'; return; }
        cur = id; inp.disabled = false; inp.value = (st[id] || {}).w || '';
        $('.cur', node).innerHTML = `Đang chọn: <b>${esc(it.getAttribute('aria-label'))}</b>`; paint();
      } else if (sw && cur) { (st[cur] = st[cur] || {}).c = sw.dataset.c; paint(); }
    });
    inp.addEventListener('input', () => { if (cur) { (st[cur] = st[cur] || {}).w = inp.value.toUpperCase(); paint(); } });
    paint();
    return { el: node, check: () => {
      $('.keys', node).hidden = false;
      return grade(p.tasks.map((t, i) => { const s = st[t.id] || {}; return { node: $$('.keys li', node)[i], ok: t.c ? s.c === t.c : same(s.w, t.w), answer: t.c ? `${t.d} → ${t.c}` : `${t.d} → viết "${t.w}"` }; }));
    } };
  },

  // Speaking Part 1
  diff(p) {
    const node = el(`<div>
      <div class="two"><figure><figcaption>Tranh của giám khảo</figcaption>${scene(p.scA)}</figure><figure><figcaption>Tranh của em</figcaption>${scene(p.scB)}</figure></div>
      <ol class="turns">${p.lines.map((l, i) => `<li class="${i ? '' : 'ex'}">
        <div class="tr"><span class="no">${i ? i : 'VD'}</span><button type="button" class="btn small sp" data-t="${esc(l.e)}">${ICON.spk} Giám khảo nói</button>
          <button type="button" class="link rv">${i ? 'Xem câu mẫu' : ''}</button>${i ? '<label class="did"><input type="checkbox"> Em đã nói được</label>' : ''}</div>
        <div class="model"${i ? ' hidden' : ''}><p><b>Giám khảo:</b> ${esc(l.e)}</p><p><b>Em:</b> ${esc(l.m)}</p></div></li>`).join('')}</ol></div>`);
    return speakWire(node);
  },
  // Speaking Part 2
  info(p) {
    const node = el(`<div class="info">
      <h3>A. Em hỏi giám khảo về <i>${esc(p.A.t)}</i></h3>
      <ol class="turns">${p.A.prompts.map((x, i) => `<li><div class="tr"><span class="no">${i + 1}</span><span class="prompt">${esc(x.p)}</span>
        <button type="button" class="link rv">Xem câu hỏi mẫu</button><label class="did"><input type="checkbox"> Em đã hỏi được</label></div>
        <div class="model" hidden><p><b>Em:</b> ${esc(x.q)}</p><p><b>Giám khảo:</b> ${esc(x.r)} <button type="button" class="btn small sp" data-t="${esc(x.r)}">${ICON.spk} Nghe</button></p></div></li>`).join('')}</ol>
      <h3>B. Giám khảo hỏi em về <i>${esc(p.B.t)}</i></h3>
      <table class="infocard"><tbody>${p.B.card.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
      <ol class="turns">${p.B.qs.map((x, i) => `<li><div class="tr"><span class="no">${i + 1}</span><button type="button" class="btn small sp" data-t="${esc(x.q)}">${ICON.spk} Nghe câu hỏi</button>
        <button type="button" class="link rv">Xem câu trả lời mẫu</button><label class="did"><input type="checkbox"> Em đã trả lời được</label></div>
        <div class="model" hidden><p><b>Giám khảo:</b> ${esc(x.q)}</p><p><b>Em:</b> ${esc(x.m)}</p></div></li>`).join('')}</ol></div>`);
    return speakWire(node);
  },
  // Speaking Part 3
  story(p) {
    const intro = p.panels[0].m;
    const node = el(`<div>
      <div class="panels ${p.panels.length === 4 ? 'four' : 'five'}">${p.panels.map((x, i) => `<figure class="panel bg-${x.bg}"><span class="pn">${i + 1}</span><div class="pe">${esc(x.s)}</div></figure>`).join('')}</div>
      <ol class="turns">${p.panels.map((x, i) => `<li class="${i ? '' : 'ex'}"><div class="tr"><span class="no">${i + 1}</span>
        ${i ? '<button type="button" class="link rv">Xem câu mẫu</button><label class="did"><input type="checkbox"> Em đã kể được</label>' : `<button type="button" class="btn small sp" data-t="${esc(intro)}">${ICON.spk} Giám khảo kể tranh 1</button>`}</div>
        <div class="model"${i ? ' hidden' : ''}><p>${esc(x.m)}</p></div></li>`).join('')}</ol></div>`);
    return speakWire(node);
  },
  // Movers Speaking Part 3: tìm hình khác loại
  oddone(p) {
    const u = ++UID;
    const node = el(`<div><ol class="turns odd">${p.sets.map((s, i) => `<li class="${i ? '' : 'ex'}" data-i="${i}">
      <div class="tr"><span class="no">${i ? i : 'VD'}</span><span class="prompt">Hình nào khác loại?</span>${i ? '' : '<em class="extag">Ví dụ</em>'}</div>
      <div class="oddrow">${s.o.map((o, j) => i
        ? `<label class="pick"><input type="radio" name="o${u}_${i}" value="${j}"><span class="pp">${esc(o.pic)}</span><small>${esc(o.l)}</small></label>`
        : `<span class="pick${j === s.a ? ' on' : ''}"><span class="pp">${esc(o.pic)}</span><small>${esc(o.l)}</small></span>`).join('')}</div>
      <div class="tr">${i ? '<button type="button" class="link rv">Xem câu trả lời mẫu</button><label class="did"><input type="checkbox"> Em đã nói được lý do</label>' : ''}
        <button type="button" class="btn small sp" data-t="${esc(s.m)}">${ICON.spk} Nghe câu mẫu</button></div>
      <div class="model"${i ? ' hidden' : ''}><p><b>Giám khảo:</b> Which one is different? Why?</p><p><b>Em:</b> ${esc(s.m)}</p></div></li>`).join('')}</ol></div>`);
    const w = speakWire(node), lis = $$('.odd li:not(.ex)', node);
    return { el: node, speak: true, check: () => {
      const r = grade(p.sets.slice(1).map((s, i) => { const v = $('input:checked', lis[i]); return { node: $('.oddrow', lis[i]), ok: !!v && +v.value === s.a, answer: s.o[s.a].l }; }));
      const d = w.check(); return { s: r.s + d.s, m: r.m + d.m };
    } };
  },
  // Speaking Part 4
  personal(p) {
    const node = el(`<div><ol class="turns">${p.qs.map((x, i) => `<li><div class="tr"><span class="no">${i + 1}</span><button type="button" class="btn small sp" data-t="${esc(x.q)}">${ICON.spk} Nghe câu hỏi</button>
      <button type="button" class="link rv">Xem câu hỏi và gợi ý</button><label class="did"><input type="checkbox"> Em đã trả lời được</label></div>
      <div class="model" hidden><p><b>Giám khảo:</b> ${esc(x.q)}</p><p><b>Ví dụ:</b> ${esc(x.m)}</p><p class="tip">Mẹo: ${esc(x.tip)}</p></div></li>`).join('')}</ol></div>`);
    return speakWire(node);
  }
};
function speakWire(node) {
  node.addEventListener('click', e => {
    const sp = e.target.closest('.sp'), rv = e.target.closest('.rv');
    if (sp) say1(sp.dataset.t);
    if (rv) { const m = $('.model', rv.closest('li')); m.hidden = !m.hidden; }
  });
  return { el: node, speak: true, check: () => { const b = $$('.did input', node); return { s: b.filter(x => x.checked).length, m: b.length }; } };
}

// ---------- Thông tin các phần thi ----------
const SK_M = {
  rw: { t: 'Đọc & Viết', en: 'Reading & Writing', time: '30 phút', d: '6 phần: chọn từ theo định nghĩa, hội thoại, điền từ vào truyện, hoàn thành câu và viết về một bức tranh.' },
  ls: { t: 'Nghe', en: 'Listening', time: 'khoảng 25 phút', d: '5 phần: nối tên, điền thông tin, nối tranh, chọn tranh, tô màu và viết.' },
  sp: { t: 'Nói', en: 'Speaking', time: '5–7 phút', d: '4 phần: tìm điểm khác, kể chuyện theo tranh, tìm hình khác loại, nói về bản thân.' }
};
const INFO_M = {
  rw: [
    { t: 'Đọc định nghĩa, chọn từ', tip: 'Khung có nhiều từ kèm tranh hơn số câu, nên có từ thừa. Đọc phần đầu câu (This is…, You can…) để biết cần người, con vật hay đồ vật.' },
    { t: 'Hội thoại, chọn A, B, C', tip: 'Mỗi câu chọn lời đáp hợp nhất trong 3 lựa chọn. Để ý từ để hỏi và câu Yes/No.' },
    { t: 'Điền từ vào truyện', tip: 'Xem chỗ trống cần danh từ, động từ hay tính từ. Câu 6: chọn tên nói về cả câu chuyện.' },
    { t: 'Chọn từ đúng (A, B, C)', tip: 'Bài đọc thông tin, 5 chỗ trống. Đọc cả câu, để ý số ít/số nhiều, giới từ và dạng động từ.' },
    { t: 'Hoàn thành câu (1–3 từ)', tip: 'Tìm thông tin trong từng đoạn truyện. Chép đúng từ, không viết quá 3 từ.' },
    { t: 'Nhìn tranh và viết', tip: 'Hoàn thành câu, trả lời câu hỏi và tự viết 2 câu về bức tranh. Viết câu ngắn, đúng chính tả.' }
  ],
  ls: [
    { t: 'Nghe và nối tên', tip: 'Trước khi nghe, nhìn tranh: mỗi người đang làm gì, mặc gì. Có tên thừa.' },
    { t: 'Nghe và điền thông tin', tip: 'Đáp án là 1 từ hoặc số. Tên được đánh vần từng chữ — viết đúng chính tả.' },
    { t: 'Nghe và nối tranh', tip: 'Gọi tên các tranh trước khi nghe. Đáp án thường đến sau "but" hoặc sau khi người nói đổi ý.' },
    { t: 'Nghe và chọn A, B, C', tip: 'Đọc câu hỏi và nhìn 3 tranh trước. Thường cả 3 thứ đều được nhắc đến — nghe đến hết.' },
    { t: 'Nghe, tô màu và viết', tip: 'Nghe vị trí để tô đúng đồ vật. Người nói có thể đổi màu giữa chừng.' }
  ],
  sp: [
    { t: 'Tìm điểm khác nhau', tip: 'Nghe giám khảo nói về tranh của họ, rồi nói tranh của em khác ở đâu: "In my picture, …".' },
    { t: 'Kể chuyện theo tranh', tip: 'Giám khảo kể tranh 1. Em kể tiếp tranh 2–4: ai, làm gì, cảm thấy thế nào.' },
    { t: 'Tìm hình khác loại', tip: 'Mỗi bộ 4 hình có 1 hình khác. Nói hình nào khác và vì sao: "The … is different. The others are …".' },
    { t: 'Câu hỏi về bản thân', tip: 'Trả lời bằng câu đầy đủ và thêm một chi tiết nhỏ.' }
  ]
};
const SK_F = {
  rw: { t: 'Đọc & Viết', en: 'Reading & Writing', time: '40 phút', d: '7 phần: đọc hiểu, chọn từ, điền từ và viết truyện ngắn.' },
  ls: { t: 'Nghe', en: 'Listening', time: 'khoảng 25 phút', d: '5 phần: nối tên, điền thông tin, chọn tranh, tô màu và viết.' },
  sp: { t: 'Nói', en: 'Speaking', time: '7–9 phút', d: '4 phần: tìm điểm khác, hỏi đáp, kể chuyện, nói về bản thân.' }
};
const INFO_F = {
  rw: [
    { t: 'Đọc định nghĩa, chọn từ', tip: 'Đọc kỹ từng định nghĩa, gạch dưới từ khóa (người, nơi chốn, đồ vật…). Có 4 từ thừa trong khung.' },
    { t: 'Hội thoại', tip: 'Đọc câu hỏi và để ý từ để hỏi: Where → nơi chốn, When/What time → thời gian, How → cách thức.' },
    { t: 'Điền từ vào truyện', tip: 'Xem chỗ trống cần danh từ, động từ hay tính từ. Câu 6: chọn tên nói về cả câu chuyện, không chỉ một chi tiết.' },
    { t: 'Chọn từ đúng (A, B, C)', tip: 'Đọc cả câu trước khi chọn. Để ý ngữ pháp: chủ ngữ số nhiều, so sánh hơn (than), giới từ.' },
    { t: 'Hoàn thành câu (1–4 từ)', tip: 'Chép đúng từ trong truyện, không viết quá 4 từ. Kiểm tra chính tả và câu có đúng ngữ pháp không.' },
    { t: 'Viết 1 từ vào chỗ trống', tip: 'Thường là giới từ (to, of, for, with), mạo từ (the) hoặc động từ quá khứ. Chỉ viết đúng 1 từ.' },
    { t: 'Viết truyện theo tranh', tip: 'Viết từ 20 từ trở lên, nói về cả 3 tranh, dùng thì quá khứ và từ nối (then, so, but, because).' }
  ],
  ls: [
    { t: 'Nghe và nối tên', tip: 'Trước khi nghe, nhìn tranh: mỗi người đang làm gì, cầm gì. Có 1 tên và 1 người thừa.' },
    { t: 'Nghe và điền thông tin', tip: 'Đáp án là 1 từ hoặc số. Tên riêng sẽ được đánh vần từng chữ cái — viết đúng chính tả.' },
    { t: 'Nghe và chọn tranh', tip: 'Người nói hay nhắc tới đồ vật "suýt chọn" rồi đổi ý. Nghe đến hết câu mới chọn.' },
    { t: 'Nghe và chọn A, B, C', tip: 'Đọc câu hỏi trước khi nghe. Cẩn thận với từ "but", "no", "not" — đáp án thường đến sau đó.' },
    { t: 'Nghe, tô màu và viết', tip: 'Để ý vị trí (in the bucket, on the roof, next to…) để tô đúng đồ vật. Có cả phần viết chữ.' }
  ],
  sp: [
    { t: 'Tìm điểm khác nhau', tip: 'Bắt đầu bằng "In my picture, …". Nói thành câu đầy đủ, không chỉ 1 từ.' },
    { t: 'Hỏi – đáp thông tin', tip: 'Đặt câu hỏi đúng: What / Where / How old / What time… Trả lời bằng câu ngắn, rõ ràng.' },
    { t: 'Kể chuyện theo tranh', tip: 'Giám khảo kể tranh 1. Em kể tiếp tranh 2–5, dùng thì hiện tại tiếp diễn hoặc quá khứ, nối các tranh với nhau.' },
    { t: 'Câu hỏi về bản thân', tip: 'Trả lời bằng câu đầy đủ và thêm một chi tiết nhỏ (vì sao, với ai, ở đâu).' }
  ]
};

// ---------- Trình độ ----------
const LEVELS = {
  movers: { key: 'movers', pre: 'm-', name: 'Movers', cefr: 'A1', age: 'khoảng 7–10 tuổi', grade: 'Lớp 3–4', data: 'MOV', SK: SK_M, INFO: INFO_M, min: { rw: 30, ls: 25 }, words: 3 },
  flyers: { key: 'flyers', pre: '', name: 'Flyers', cefr: 'A2', age: 'khoảng 9–12 tuổi', grade: 'Lớp 4–6', data: 'FLY', SK: SK_F, INFO: INFO_F, min: { rw: 40, ls: 25 }, words: 4 }
};
function setLevel(k) {
  if (LV && LV.key === k) return;
  LV = LEVELS[k];
  D = window[LV.data] || { vocab: [], tests: [] };
  TESTS = (D.tests || []).slice().sort((a, b) => a.id.localeCompare(b.id));
  VOC = D.vocab || []; GR = D.grammar || []; LS = D.lessons || []; PLAN = D.plan || []; TIPS = D.tips || []; VID = D.videos || {};
  SK = LV.SK; INFO = LV.INFO;
  // Flyers giữ kho tiến độ cũ (S.best, S.plan); trình độ khác có kho riêng trong S.lv.
  if (k === 'flyers') { BEST = S.best; PLANS = S.plan; }
  else { const o = S.lv[k] = S.lv[k] || {}; BEST = o.best = o.best || {}; PLANS = o.plan = o.plan || {}; }
  document.body.dataset.level = k;
  $('.nav').innerHTML = [[LV.key, LV.name, 'hub'], ['learn', 'Bài học'], ['vocab', 'Từ vựng'], ['grammar', 'Ngữ pháp'], ['rw', 'Đọc &amp; Viết'], ['ls', 'Nghe'], ['sp', 'Nói'], ['mock', 'Thi thử']]
    .map(([r, t, k2]) => `<a href="#${k2 ? r : LV.pre + r}" data-k="${k2 || r}">${t}</a>`).join('');
  $$('.lvsw a').forEach(a => a.classList.toggle('on', a.dataset.lv === k));
}

// ---------- Khung một phần thi ----------
function mount(P, sk, n, mock = false) {
  const r = R[P.type](P);
  const info = INFO[sk][n - 1];
  const shell = el(`<section class="part" id="part-${sk}${n}">
    <header class="ph"><span class="tag">Part ${n}</span><div><h2>${esc(info.t)}</h2><p class="instr" lang="en">${esc(P.instr)}</p></div></header>
    ${mock ? '' : `<details class="tipbox"><summary>Mẹo làm bài</summary><p>${esc(info.tip)}</p>${lessonOf(sk, n) ? `<p><a href="#${LV.pre}learn-${sk}${n}">Xem bài học đầy đủ Part ${n} →</a></p>` : ''}</details>`}
    <div class="pb"></div><div class="out" aria-live="polite"></div></section>`);
  $('.pb', shell).append(r.el);
  r.shell = shell;
  return r;
}

// ---------- Các trang ----------
let timer = null;
const PICTURE = `<svg class="hero-art" viewBox="0 0 600 440" role="img" aria-label="Diều và máy bay giấy bay trên đồi xanh">
  <defs><linearGradient id="hl" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--hill1)"/><stop offset="1" stop-color="var(--hill2)"/></linearGradient></defs>
  <circle cx="470" cy="95" r="78" fill="var(--sun)" opacity=".25"/><circle cx="470" cy="95" r="52" fill="var(--sun)"/>
  <g fill="var(--cloud)"><ellipse cx="120" cy="80" rx="62" ry="22"/><ellipse cx="150" cy="64" rx="38" ry="26"/><ellipse cx="96" cy="70" rx="28" ry="20"/>
  <ellipse cx="380" cy="190" rx="50" ry="17"/><ellipse cx="404" cy="177" rx="30" ry="20"/></g>
  <path d="M0 330 Q150 250 320 310 T600 290 V440 H0Z" fill="var(--hill3)"/>
  <path d="M0 370 Q180 300 360 360 T600 350 V440 H0Z" fill="url(#hl)"/>
  <path d="M248 132 C230 220 190 270 176 334" fill="none" stroke="var(--line2)" stroke-width="2"/>
  <g transform="translate(248 130) rotate(-12)"><path d="M0-58 40 0 0 70-40 0Z" fill="var(--coral)"/><path d="M0-58 40 0H0Z" fill="#ffd23f"/><path d="M0 70-40 0H0Z" fill="#ffd23f"/><path d="M0-58V70M-40 0H40" stroke="#fff" stroke-width="2.5"/>
  <text x="-17" y="-8" font-family="Baloo 2, sans-serif" font-weight="800" font-size="26" fill="#fff">A</text></g>
  <path d="M240 200 q-14 22 4 38 q16 14 0 34 q-14 16 2 32" fill="none" stroke="var(--ink2)" stroke-width="2"/>
  <g fill="var(--coral)"><path d="M232 230l12-6 0 12z"/><path d="M234 268l12-6 0 12z"/><path d="M236 300l12-6 0 12z"/></g>
  <circle cx="176" cy="318" r="12" fill="#f5c9a0"/><path d="M166 330h20l6 36h-32z" fill="var(--coral)"/><path d="M168 366l-4 22M184 366l4 22" stroke="var(--ink2)" stroke-width="5" stroke-linecap="round"/><path d="M164 312q12-14 24 0" fill="#5a3a22"/>
  <path d="M330 250 C380 180 470 260 520 200" fill="none" stroke="var(--cloud)" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
  <g transform="translate(520 196) rotate(-24)"><path d="M-42 0 40-20 6 22Z" fill="#fff"/><path d="M-42 0 40-20 0 6Z" fill="#d6ebff"/><path d="M0 6 6 22 -6 10Z" fill="#9cc8f2"/></g>
</svg>`;

function viewHome() {
  app.innerHTML = `
  <section class="hero band"><div class="wrap hero-in">
    <div class="hero-t">
      <h1>Bé ôn thi tiếng Anh Cambridge, vui như chơi</h1>
      <p class="lead">Luyện đủ 3 kỹ năng Đọc &amp; Viết, Nghe, Nói đúng cấu trúc bài thi Movers và Flyers, có bài học kèm video, từ vựng có hình và giọng đọc tiếng Anh.</p>
      <div class="cta"><a class="btn big sun" href="#movers">Ôn Movers</a><a class="btn big sun" href="#flyers">Ôn Flyers</a></div>
    </div>${PICTURE}</div></section>
  <section class="band"><div class="wrap">
    <h2 class="h">Chọn trình độ</h2>
    <div class="levels">
      <div class="level off"><span class="lv">Pre A1</span><h3>Starters</h3><p>Lớp 1–3. Làm quen từ vựng và câu đơn giản.</p><span class="soon">Sắp ra mắt</span></div>
      <a class="level on" href="#movers"><span class="lv">A1</span><h3>Movers</h3><p>Lớp 3–4. Đọc đoạn ngắn, nghe hội thoại, kể chuyện theo 4 tranh.</p><span class="go">Vào học →</span></a>
      <a class="level on" href="#flyers"><span class="lv">A2</span><h3>Flyers</h3><p>Lớp 4–6. Đọc truyện, viết câu, kể chuyện theo tranh.</p><span class="go">Vào học →</span></a>
    </div>
  </div></section>
  <section class="band alt"><div class="wrap">
    <h2 class="h">Mỗi kỳ thi gồm 3 bài</h2>
    <div class="papers">${['rw', 'ls', 'sp'].map(k => `<div class="paper p-${k}"><h3>${SK_F[k].t}<small lang="en">${SK_F[k].en}</small></h3><p class="time">Movers: ${SK_M[k].time} · Flyers: ${SK_F[k].time}</p><p>${k === 'rw' ? 'Movers 6 phần, Flyers 7 phần: đọc hiểu, chọn từ, điền từ và viết.' : k === 'ls' ? '5 phần: nối tên, điền thông tin, nối tranh, chọn tranh, tô màu và viết.' : '4 phần: tìm điểm khác, kể chuyện theo tranh, hỏi đáp, nói về bản thân.'}</p></div>`).join('')}</div>
    <p class="note">Mỗi bài được Cambridge xếp từ 1 đến 5 khiên, tổng tối đa 15 khiên. Không có đậu hay trượt — mục tiêu là bé tiến bộ mỗi lần luyện.</p>
  </div></section>
  <section class="band"><div class="wrap">
    <h2 class="h">Lộ trình gợi ý cho bố mẹ</h2>
    <ol class="steps">
      <li><b>Tuần 1–2</b><span>Mỗi ngày 1 chủ đề từ vựng và 1 chủ điểm ngữ pháp: nghe, đọc to, làm bài luyện.</span></li>
      <li><b>Tuần 3–4</b><span>Luyện lần lượt các phần Đọc &amp; Viết, mỗi ngày 1–2 phần, xem video bài học trước khi làm.</span></li>
      <li><b>Tuần 5–6</b><span>Luyện 5 phần Nghe, nghe 2 lần rồi mới xem lời thoại.</span></li>
      <li><b>Tuần 7</b><span>Luyện Nói cùng bố mẹ: bố mẹ đóng vai giám khảo.</span></li>
      <li><b>Tuần 8</b><span>Làm đề thi thử có tính giờ, xem lại câu sai.</span></li>
    </ol>
    <div class="cta"><a class="btn sun" href="#m-plan">Lộ trình chi tiết Movers</a><a class="btn sun" href="#plan">Lộ trình chi tiết Flyers</a></div>
  </div></section>`;
}

const pct = k => { const b = BEST[k]; return b ? Math.round(b.s / b.m * 100) : null; };
function skillProgress(sk) {
  let done = 0, tot = 0, sum = 0;
  TESTS.forEach(t => (t[sk] || []).forEach((_, i) => { tot++; const v = pct(`${t.id}-${sk}${i + 1}`); if (v != null) { done++; sum += v; } }));
  return { done, tot, avg: done ? Math.round(sum / done) : 0 };
}
function viewHub() {
  const vk = VOC.reduce((a, t) => a + t.words.filter(w => S.known[w.en]).length, 0), vt = VOC.reduce((a, t) => a + t.words.length, 0);
  app.innerHTML = `
  <section class="band head"><div class="wrap">
    <p class="crumbs"><a href="#home">Trang chủ</a> › ${LV.name}</p>
    <h1>Góc học ${LV.name}</h1>
    <p class="lead">Trình độ ${LV.cefr} · dành cho bé ${LV.age}. Xem bài học trước, rồi chọn kỹ năng để luyện từng phần, hoặc làm đề thi thử.</p>
  </div></section>
  <section class="band"><div class="wrap">
    <div class="skills">
      <a class="skill s-learn" href="#${LV.pre}learn"><h2>Bài học &amp; mẹo</h2><p>${LS.length} bài dạy cách làm từng phần · lộ trình 8 tuần</p>${bar(LS.filter(l => BEST['l-' + l.id]).length / (LS.length || 1) * 100, `Đã học ${LS.filter(l => BEST['l-' + l.id]).length}/${LS.length} bài`)}</a>
      <a class="skill s-vocab" href="#${LV.pre}vocab"><h2>Từ vựng</h2><p>${VOC.length} chủ đề · ${vt} từ có hình và giọng đọc</p>${bar(vk / vt * 100, `${vk}/${vt} từ đã thuộc`)}</a>
      <a class="skill s-gram" href="#${LV.pre}grammar"><h2>Ngữ pháp</h2><p>${GR.length} chủ điểm · giải thích tiếng Việt và bài luyện</p>${bar(GR.filter(g => BEST['g-' + g.id]).length / (GR.length || 1) * 100, `Đã luyện ${GR.filter(g => BEST['g-' + g.id]).length}/${GR.length} chủ điểm`)}</a>
      ${['rw', 'ls', 'sp'].map(k => { const p = skillProgress(k); return `<a class="skill s-${k}" href="#${LV.pre}${k}"><h2>${SK[k].t}</h2><p>${INFO[k].length} phần · ${SK[k].time}</p>${bar(p.done / p.tot * 100, `Đã luyện ${p.done}/${p.tot} bài${p.done ? ` · trung bình ${p.avg}%` : ''}`)}</a>`; }).join('')}
      <a class="skill s-mock" href="#${LV.pre}mock"><h2>Thi thử</h2><p>${TESTS.length} đề có tính giờ, chấm điểm và ước tính khiên</p>${bar(TESTS.filter(t => BEST[`mock-${t.id}-rw`]).length / TESTS.length * 100, `${TESTS.filter(t => BEST[`mock-${t.id}-rw`] || BEST[`mock-${t.id}-ls`]).length}/${TESTS.length} đề đã làm`)}</a>
    </div>
    <p class="note">${window.CCUser ? `Tiến độ được lưu vào tài khoản <b>${esc(window.CCUser.email)}</b>.` : `Tiến độ đang lưu trên máy này. <a href="#account">Đăng nhập</a> để lưu online, học tiếp trên máy khác.`} <button type="button" class="link" id="wipe">Xóa tiến độ</button></p>
  </div></section>`;
  $('#wipe').onclick = e => { if (e.target.dataset.sure) { S = { best: {}, known: {}, plan: {}, lv: {} }; save(); setLevel(LV.key); viewHub(); } else { e.target.dataset.sure = 1; e.target.textContent = 'Bấm lần nữa để xóa hết'; } };
}
const bar = (w, label) => `<div class="bar"><i style="width:${Math.max(0, Math.min(100, w || 0))}%"></i></div><small>${label}</small>`;

function viewSkill(sk) {
  app.innerHTML = `
  <section class="band head h-${sk}"><div class="wrap">
    <p class="crumbs"><a href="#${LV.key}">${LV.name}</a> › ${SK[sk].t}</p>
    <h1>${SK[sk].t} <small lang="en">${SK[sk].en}</small></h1>
    <p class="lead">${SK[sk].d} Thời gian thi: ${SK[sk].time}.${sk === 'ls' ? ' Bài nghe dùng giọng đọc tiếng Anh của trình duyệt — hãy bật loa.' : ''}${sk === 'sp' ? ' Luyện cùng bố mẹ: bấm nghe câu của giám khảo, bé nói to, rồi mở câu mẫu để so sánh.' : ''}</p>
  </div></section>
  <section class="band"><div class="wrap"><ol class="partlist">
    ${INFO[sk].map((x, i) => `<li><span class="pnum">${i + 1}</span><div class="pinfo"><h3>${esc(x.t)}</h3><p>${esc(x.tip)}</p></div>
      <div class="pgo">${lessonOf(sk, i + 1) ? `<a class="btn small learnbtn" href="#${LV.pre}learn-${sk}${i + 1}">Bài học</a>` : ''}${TESTS.map(t => { const v = pct(`${t.id}-${sk}${i + 1}`); return `<a class="btn small${v != null ? ' done' : ''}" href="#${LV.pre}${sk}${i + 1}-${t.id}">${esc(t.name)}${v != null ? ` · ${v}%` : ''}</a>`; }).join('')}</div></li>`).join('')}
  </ol></div></section>`;
}

function viewPart(sk, n, tid) {
  const t = TESTS.find(x => x.id === tid), P = t && t[sk] && t[sk][n - 1];
  if (!P) return notFound();
  const key = `${t.id}-${sk}${n}`, total = INFO[sk].length;
  app.innerHTML = `
  <section class="band head slim h-${sk}"><div class="wrap">
    <p class="crumbs"><a href="#${LV.key}">${LV.name}</a> › <a href="#${LV.pre}${sk}">${SK[sk].t}</a> › Part ${n} · ${esc(t.name)}</p>
    <div class="tabs scroll" aria-label="Các phần">${INFO[sk].map((x, i) => `<a class="tab${i + 1 === n ? ' on' : ''}" href="#${LV.pre}${sk}${i + 1}-${t.id}">Part ${i + 1}</a>`).join('')}</div>
    <div class="tabs" aria-label="Đề">${TESTS.map(x => `<a class="tab small${x.id === tid ? ' on' : ''}" href="#${LV.pre}${sk}${n}-${x.id}">${esc(x.name)}</a>`).join('')}</div>
  </div></section>
  <section class="band work"><div class="wrap" id="slot"></div></section>`;
  const r = mount(P, sk, n);
  const acts = el(`<div class="actions">
    <button type="button" class="btn big check">${r.speak ? 'Lưu kết quả' : 'Kiểm tra'}</button>
    <button type="button" class="btn ghost redo">Làm lại</button>
    ${n < total ? `<a class="btn ghost" href="#${LV.pre}${sk}${n + 1}-${t.id}">Part ${n + 1} →</a>` : `<a class="btn ghost" href="#${LV.pre}${sk}">Xong ${SK[sk].t}</a>`}
  </div>`);
  $('#slot').append(r.shell, acts);
  $('.check', acts).onclick = () => {
    const res = r.check();
    $('.out', r.shell).innerHTML = banner(res.s, res.m);
    $$('.player', r.shell).forEach(p => p.showScript());
    keep(key, res.s, res.m);
    $('.out', r.shell).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  $('.redo', acts).onclick = () => { T.stop(); viewPart(sk, n, tid); };
}

function viewMock() {
  app.innerHTML = `
  <section class="band head h-mock"><div class="wrap">
    <p class="crumbs"><a href="#${LV.key}">${LV.name}</a> › Thi thử</p>
    <h1>Thi thử ${LV.name}</h1>
    <p class="lead">Làm cả bài như thi thật, có đồng hồ đếm ngược. Nộp bài để xem điểm từng phần và số khiên ước tính. Bài Nói nên luyện cùng bố mẹ ở mục <a href="#${LV.pre}sp">Nói</a>.</p>
  </div></section>
  <section class="band"><div class="wrap"><div class="mocks">
    ${TESTS.map(t => `<div class="mock"><h2>${esc(t.name)}</h2>
      ${['rw', 'ls'].map(k => { const b = BEST[`mock-${t.id}-${k}`]; return `<a class="mrow" href="#${LV.pre}mock-${t.id}-${k}"><span><b>${SK[k].t}</b><small>${LV.min[k]} phút · ${INFO[k].length} phần</small></span>${b ? `<span class="mres">${b.s}/${b.m} ${shields(shieldsOf(b.s / b.m))}</span>` : '<span class="mres">Chưa làm</span>'}<span class="go">Làm bài →</span></a>`; }).join('')}
    </div>`).join('')}
  </div>
  <p class="note">Khiên ước tính theo tỉ lệ câu đúng (90% → 5 khiên, 75% → 4, 60% → 3, 40% → 2). Đây không phải thang điểm chính thức của Cambridge.</p>
  </div></section>`;
}

function viewMockRun(tid, sk) {
  const t = TESTS.find(x => x.id === tid); if (!t) return notFound();
  const secs = LV.min[sk] * 60; let left = secs, done = false;
  app.innerHTML = `
  <div class="mockbar"><div class="wrap"><span><b>${esc(t.name)} · ${SK[sk].t}</b></span><span class="clock" aria-live="off">--:--</span><button type="button" class="btn sun submit">Nộp bài</button></div></div>
  <section class="band work"><div class="wrap" id="slot"><div id="summary"></div></div></section>`;
  const parts = t[sk].map((P, i) => mount(P, sk, i + 1, true));
  parts.forEach(r => $('#slot').append(r.shell));
  const clock = $('.clock');
  const tick = () => { const m = Math.floor(left / 60), s = left % 60; clock.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; clock.classList.toggle('low', left <= 300); };
  const submit = () => {
    if (done) return; done = true; clearInterval(timer); T.stop();
    const res = parts.map(r => r.check());
    res.forEach((x, i) => { $('.out', parts[i].shell).innerHTML = banner(x.s, x.m); $$('.player', parts[i].shell).forEach(p => p.showScript()); });
    const s = res.reduce((a, x) => a + x.s, 0), m = res.reduce((a, x) => a + x.m, 0), sh = shieldsOf(s / m);
    keep(`mock-${t.id}-${sk}`, s, m);
    $('#summary').innerHTML = `<div class="summary"><h2>Kết quả: ${s}/${m} câu</h2>${shields(sh)}<p>Ước tính <b>${sh}/5 khiên</b>. Thời gian làm bài: ${Math.round((secs - left) / 60)} phút.</p>
      <div class="sbars">${res.map((x, i) => `<button type="button" data-to="part-${sk}${i + 1}" class="srow"><span>Part ${i + 1}</span><div class="bar"><i style="width:${x.m ? x.s / x.m * 100 : 0}%"></i></div><b>${x.s}/${x.m}</b></button>`).join('')}</div>
      <p class="note">Kéo xuống để xem đáp án từng câu. Phần viết tự do được tính theo phần em tự kiểm tra.</p>
      <a class="btn" href="#${LV.pre}mock">Về danh sách đề</a></div>`;
    $$('.srow').forEach(b => b.onclick = () => document.getElementById(b.dataset.to).scrollIntoView({ behavior: 'smooth' }));
    $('.submit').textContent = 'Đã nộp'; $('.submit').disabled = true;
    $('#summary').scrollIntoView({ behavior: 'smooth' });
  };
  $('.submit').onclick = () => { const b = $('.submit'); if (b.dataset.sure) submit(); else { b.dataset.sure = 1; b.textContent = 'Chắc chắn nộp?'; setTimeout(() => { if (!done) { delete b.dataset.sure; b.textContent = 'Nộp bài'; } }, 3000); } };
  tick();
  timer = setInterval(() => { left--; tick(); if (left <= 0) submit(); }, 1000);
}

// ---------- Từ vựng ----------
function viewVocab() {
  app.innerHTML = `
  <section class="band head h-vocab"><div class="wrap">
    <p class="crumbs"><a href="#${LV.key}">${LV.name}</a> › Từ vựng</p>
    <h1>Từ vựng ${LV.name}</h1>
    <p class="lead">Mỗi chủ đề có thẻ từ kèm hình, nghĩa tiếng Việt, câu ví dụ và giọng đọc. Học xong thì làm bài đố để nhớ lâu.</p>
    <button type="button" class="btn sun" id="mix">Đố vui trộn mọi chủ đề</button>
  </div></section>
  <section class="band"><div class="wrap">
    <div id="qbox"></div>
    <div class="topics">${VOC.map(t => { const k = t.words.filter(w => S.known[w.en]).length; return `<a class="topic" href="#${LV.pre}vocab-${t.id}"><span class="tp">${esc(t.pic)}</span><span class="tn"><b lang="en">${esc(t.en)}</b><small>${esc(t.vi)}</small></span>${bar(k / t.words.length * 100, `${k}/${t.words.length} từ`)}</a>`; }).join('')}</div>
  </div></section>`;
  $('#mix').onclick = () => { const all = VOC.flatMap(t => t.words); quizPicker(all, 'v-all', $('#qbox')); $('#qbox').scrollIntoView({ behavior: 'smooth' }); };
}
function viewTopic(id) {
  const tp = VOC.find(x => x.id === id); if (!tp) return notFound();
  const i = VOC.indexOf(tp), nx = VOC[(i + 1) % VOC.length];
  app.innerHTML = `
  <section class="band head h-vocab slim"><div class="wrap">
    <p class="crumbs"><a href="#${LV.pre}vocab">Từ vựng</a> › ${esc(tp.vi)}</p>
    <h1><span lang="en">${esc(tp.en)}</span> <small>${esc(tp.vi)}</small></h1>
  </div></section>
  <section class="band"><div class="wrap">
    <div class="cards">${tp.words.map((w, j) => `<div class="card${S.known[w.en] ? ' known' : ''}" data-j="${j}">
      <div class="pic${/^\d+$/.test(w.pic) ? ' num' : ''}">${esc(w.pic)}</div>
      <div class="w" lang="en">${esc(w.en)}</div><div class="vi">${esc(w.vi)}</div><p class="exs" lang="en">${esc(w.ex)}</p>
      <div class="crow"><button type="button" class="ic say" aria-label="Nghe từ ${esc(w.en)}">${ICON.spk}</button><button type="button" class="ic exsay" aria-label="Nghe câu ví dụ">${ICON.spk}<small>câu</small></button>
      <button type="button" class="kn" aria-pressed="${!!S.known[w.en]}">${S.known[w.en] ? '✓ Đã thuộc' : 'Đã thuộc?'}</button></div></div>`).join('')}</div>
    <h2 class="h">Đố vui: ${esc(tp.vi)}</h2>
    <div id="qbox"></div>
    <p class="next"><a class="btn ghost" href="#${LV.pre}vocab-${nx.id}">Chủ đề tiếp: ${esc(nx.vi)} →</a></p>
  </div></section>`;
  $('.cards').addEventListener('click', e => {
    const c = e.target.closest('.card'); if (!c) return; const w = tp.words[c.dataset.j];
    if (e.target.closest('.say')) T.word(w.en);
    else if (e.target.closest('.exsay')) { T.rate = .9; T.say([['N', w.ex]]); }
    else if (e.target.closest('.kn')) {
      if (S.known[w.en]) delete S.known[w.en]; else S.known[w.en] = 1; save();
      c.classList.toggle('known', !!S.known[w.en]); const b = $('.kn', c); b.textContent = S.known[w.en] ? '✓ Đã thuộc' : 'Đã thuộc?'; b.setAttribute('aria-pressed', !!S.known[w.en]);
    }
  });
  quizPicker(tp.words, 'v-' + tp.id, $('#qbox'));
}
function quizPicker(words, key, box) {
  const b = BEST[key];
  box.innerHTML = `<div class="qpick"><p>Chọn kiểu đố${b ? ` · điểm cao nhất ${b.s}/${b.m}` : ''}:</p>
    <button type="button" class="btn" data-m="pic">Nhìn hình, chọn từ</button>
    <button type="button" class="btn" data-m="listen">Nghe, chọn hình</button>
    <button type="button" class="btn" data-m="spell">Nhìn hình, viết từ</button></div>`;
  box.onclick = e => { const m = e.target.closest('[data-m]'); if (m) quiz(words, m.dataset.m, key, box); };
}
function quiz(words, mode, key, box) {
  const pool = shuffle(words).slice(0, 10); let i = 0, s = 0, lock = false;
  const next = () => { i++; lock = false; show(); };
  const show = () => {
    if (i >= pool.length) {
      keep(key, s, pool.length);
      box.innerHTML = banner(s, pool.length) + `<div class="qpick"><button type="button" class="btn" data-m="${mode}">Đố lại</button><button type="button" class="btn ghost" data-back="1">Đổi kiểu đố</button></div>`;
      box.onclick = e => { if (e.target.closest('[data-m]')) quiz(words, mode, key, box); if (e.target.closest('[data-back]')) quizPicker(words, key, box); };
      return;
    }
    const w = pool[i], opts = shuffle([w, ...shuffle(words.filter(x => x.en !== w.en)).slice(0, 3)]);
    const head = `<p class="qn">Câu ${i + 1}/${pool.length} · đúng ${s}</p>`;
    const pc = x => `<span class="${/^\d+$/.test(x.pic) ? 'num' : ''}">${esc(x.pic)}</span>`;
    if (mode === 'pic') box.innerHTML = `<div class="qz">${head}<div class="bigpic">${pc(w)}</div><div class="choices">${opts.map(o => `<button type="button" class="choice" data-w="${esc(o.en)}" lang="en">${esc(o.en)}</button>`).join('')}</div></div>`;
    if (mode === 'listen') box.innerHTML = `<div class="qz">${head}<button type="button" class="btn big hear">${ICON.spk} Nghe từ</button><div class="choices pics">${opts.map(o => `<button type="button" class="choice" data-w="${esc(o.en)}" aria-label="${esc(o.vi)}">${pc(o)}</button>`).join('')}</div></div>`;
    if (mode === 'spell') box.innerHTML = `<div class="qz">${head}<div class="bigpic">${pc(w)}</div><p class="vi">${esc(w.vi)}</p><form class="spell"><input type="text" class="txt" id="spell-in" aria-label="Viết từ tiếng Anh" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn">Kiểm tra</button></form><p class="fb"></p></div>`;
    box.onclick = e => {
      if (e.target.closest('.hear')) { T.word(w.en); return; }
      const c = e.target.closest('.choice'); if (!c || lock) return; lock = true;
      const ok = c.dataset.w === w.en; if (ok) s++;
      c.classList.add(ok ? 'ok' : 'bad'); $$('.choice', box).forEach(x => { if (x.dataset.w === w.en) x.classList.add('ok'); });
      T.word(w.en); setTimeout(next, ok ? 900 : 1700);
    };
    if (mode === 'listen') T.word(w.en);
    if (mode === 'spell') {
      const f = $('.spell', box), inp = $('#spell-in', box); inp.focus();
      f.onsubmit = e => {
        e.preventDefault(); if (lock) return; lock = true;
        const ok = same(inp.value, w.en); if (ok) s++;
        inp.classList.add(ok ? 'ok' : 'bad'); $('.fb', box).innerHTML = ok ? 'Đúng rồi!' : `Đáp án: <b lang="en">${esc(w.en)}</b>`;
        T.word(w.en); setTimeout(next, ok ? 900 : 2000);
      };
    }
  };
  show();
}

// ---------- Bài học, lộ trình, mẹo ----------
const lessonOf = (sk, n) => LS.find(l => l.sk === sk && l.n === n);
function viewLearn() {
  app.innerHTML = `
  <section class="band head h-learn"><div class="wrap">
    <p class="crumbs"><a href="#${LV.key}">${LV.name}</a> › Bài học</p>
    <h1>Học cách làm bài ${LV.name}</h1>
    <p class="lead">${LS.length} bài học cho ${LS.length} phần thi. Mỗi bài chỉ rõ đề trông thế nào, các bước làm, một ví dụ giải từng bước, những bẫy hay gặp và mẹo, rồi cho bé thử ngay vài câu.</p>
    <div class="cta"><a class="btn sun" href="#${LV.pre}plan">Lộ trình 8 tuần</a><a class="btn ghost light" href="#${LV.pre}tips">Mẹo phòng thi</a></div>
  </div></section>
  ${['rw', 'ls', 'sp'].map(sk => `<section class="band${sk === 'ls' ? ' alt' : ''}"><div class="wrap">
    <h2 class="h">${SK[sk].t} <small lang="en">${SK[sk].en}</small></h2>
    <ol class="glist llist">${LS.filter(l => l.sk === sk).map(l => { const v = pct('l-' + l.id); return `<li><a href="#${LV.pre}learn-${l.id}" class="p-${sk}"><span class="gnum">${l.n}</span><span class="gtt"><b>${esc(l.t)}</b><small>${esc(l.goal)}</small>${VID[l.id] ? '<em class="vtag">▶ Có video</em>' : ''}</span><span class="gres${v != null ? ' done' : ''}">${v != null ? v + '%' : 'Chưa học'}</span></a></li>`; }).join('')}</ol>
  </div></section>`).join('')}`;
}
function tryBlock(qs, u) {
  return `<ol class="qs gq">${qs.map((q, j) => {
    const blank = q.o ? '<span class="blank">_____</span>' : txt(j + 1, 'mid');
    const qt = q.q.includes('___') ? esc(q.q).replace('___', blank) : esc(q.q) + (q.o ? '' : ' ' + txt(j + 1, 'mid'));
    return `<li><span class="no">${j + 1}</span><div class="qt">${q.say ? '<div class="pslot"></div>' : ''}<p>${qt}</p>${q.o ? `<div class="pills">${q.o.map((o, k) => `<label class="pill"><input type="radio" name="l${u}_${j}" value="${k}"><span>${esc(o)}</span></label>`).join('')}</div>` : ''}</div></li>`;
  }).join('')}</ol>`;
}
function viewLesson(id) {
  const L = LS.find(x => x.id === id); if (!L) return notFound();
  const i = LS.indexOf(L), nx = LS[i + 1], u = ++UID, ex = L.example;
  app.innerHTML = `
  <section class="band head slim h-${L.sk}"><div class="wrap">
    <p class="crumbs"><a href="#${LV.pre}learn">Bài học</a> › ${SK[L.sk].t} › Part ${L.n}</p>
    <h1>Part ${L.n}: ${esc(L.t)}</h1>
    <p class="lead">Mục tiêu: ${esc(L.goal)}</p>
  </div></section>
  ${VID[L.id] ? `<section class="band vband"><div class="wrap lesson">
    <figure class="lvideo"><video controls preload="none" playsinline poster="${esc(VID[L.id].poster)}" src="${esc(VID[L.id].file)}"></video>
    <figcaption>Video bài giảng · ${Math.floor(VID[L.id].dur / 60)}:${String(VID[L.id].dur % 60).padStart(2, '0')} · giọng đọc tiếng Anh, phụ đề tiếng Việt. Xem video trước, rồi đọc phần tóm tắt bên dưới và làm bài thử.</figcaption></figure>
  </div></section>` : ''}
  <section class="band"><div class="wrap lesson">
    <div class="lbox look"><h2 class="gh">Đề trông thế nào?</h2><p>${esc(L.look)}</p></div>
    <h2 class="gh">Các bước làm bài</h2>
    <ol class="lsteps">${L.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
    <h2 class="gh">Cùng giải một câu</h2>
    <div class="lbox demo">
      ${ex.say ? '<div class="pslot demo-p"></div>' : `<p class="ditem" lang="en">${esc(ex.item)}</p>`}
      <ol class="think">${ex.think.map((s, k) => `<li${k ? ' hidden' : ''}>${esc(s)}</li>`).join('')}</ol>
      <p class="dans" hidden><b>Đáp án:</b> <span>${esc(ex.ans)}</span></p>
      <button type="button" class="btn small nextstep">Bước tiếp →</button>
    </div>
    <div class="gcols">
      <div class="gwarn"><b>Bẫy hay gặp</b><ul>${L.traps.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
      <div class="lbox ltips"><b>Mẹo</b><ul>${L.tips.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div>
    </div>
  </div></section>
  <section class="band work"><div class="wrap">
    <section class="part">
      <header class="ph"><span class="tag">Thử ngay</span><div><h2>${L.try.length} câu</h2><p class="instr">Áp dụng các bước vừa học.${L.try.some(q => q.say) ? ' Bấm nghe trước rồi chọn đáp án.' : ''}</p></div></header>
      ${L.tryText ? `<div class="story" lang="en"><p>${esc(L.tryText)}</p></div>` : ''}
      ${tryBlock(L.try, u)}
      <div class="out" aria-live="polite"></div>
    </section>
    <div class="actions">
      <button type="button" class="btn big check">Kiểm tra</button>
      <button type="button" class="btn ghost redo">Làm lại</button>
    </div>
    <div class="lnext">
      <p><b>Luyện cả phần với đề thật:</b></p>
      <div class="pgo">${TESTS.map(t => { const v = pct(`${t.id}-${L.sk}${L.n}`); return `<a class="btn small${v != null ? ' done' : ''}" href="#${LV.pre}${L.sk}${L.n}-${t.id}">${esc(t.name)}${v != null ? ` · ${v}%` : ''}</a>`; }).join('')}</div>
      ${nx ? `<a class="btn ghost" href="#${LV.pre}learn-${nx.id}">Bài tiếp: ${esc(SK[nx.sk].t)} Part ${nx.n} →</a>` : '<a class="btn ghost" href="#${LV.pre}tips">Xem mẹo phòng thi →</a>'}
    </div>
  </div></section>`;
  if (ex.say) $('.demo-p').append(player(ex.say, 'Nghe ví dụ'));
  const lis = $$('.gq > li');
  L.try.forEach((q, j) => { if (q.say) $('.pslot', lis[j]).append(player(q.say, 'Nghe')); });
  const steps = $$('.think li'), nb = $('.nextstep');
  nb.onclick = () => {
    const h = steps.find(x => x.hidden);
    if (h) h.hidden = false; else { $('.dans').hidden = false; nb.hidden = true; }
    if (!steps.some(x => x.hidden)) nb.textContent = 'Xem đáp án';
  };
  if (steps.length === 1) nb.textContent = 'Xem đáp án';
  $('.check').onclick = () => {
    const res = grade(L.try.map((q, j) => {
      const li = lis[j];
      if (q.o) { const v = $('input:checked', li); return { node: li, ok: !!v && +v.value === q.a, answer: q.o[q.a] }; }
      return { node: li, ok: same($('input', li).value, q.a), answer: q.a[0] };
    }));
    $$('.player').forEach(p => p.showScript());
    $('.part .out').innerHTML = banner(res.s, res.m);
    keep('l-' + L.id, res.s, res.m);
    $('.part .out').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  $('.redo').onclick = () => { T.stop(); viewLesson(id); };
}
const planKey = r => { let m;
  if ((m = r.match(/^learn-(.+)$/))) return 'l-' + m[1];
  if ((m = r.match(/^grammar-(.+)$/))) return 'g-' + m[1];
  if ((m = r.match(/^(rw|ls|sp)(\d)-(t\d+)$/))) return `${m[3]}-${m[1]}${m[2]}`;
  if (/^mock-/.test(r)) return r;
  return null; };
const planDone = r => !!PLANS[r] || !!BEST[planKey(r)];
function viewPlan() {
  const all = PLAN.flatMap(w => w.items), done = all.filter(([r]) => planDone(r)).length;
  app.innerHTML = `
  <section class="band head h-learn"><div class="wrap">
    <p class="crumbs"><a href="#${LV.pre}learn">Bài học</a> › Lộ trình 8 tuần</p>
    <h1>Lộ trình ôn ${LV.name} 8 tuần</h1>
    <p class="lead">Mỗi tuần 4–5 buổi, mỗi buổi 20–30 phút. Bài nào làm xong sẽ tự đánh dấu; việc khác (học từ vựng, đọc mẹo) bé tự tích vào ô.</p>
    ${bar(done / (all.length || 1) * 100, `Đã xong ${done}/${all.length} việc`)}
  </div></section>
  <section class="band"><div class="wrap"><div class="weeks">
    ${PLAN.map(w => { const d = w.items.filter(([r]) => planDone(r)).length; return `<section class="week${d === w.items.length ? ' full' : ''}"><h2><span>Tuần ${w.w}</span>${esc(w.t)}<small>${d}/${w.items.length}</small></h2>
      <ul>${w.items.map(([r, lab]) => { const auto = !!BEST[planKey(r)]; return `<li><label class="chk"><input type="checkbox" data-r="${esc(r)}"${planDone(r) ? ' checked' : ''}${auto ? ' disabled' : ''} aria-label="Đánh dấu xong: ${esc(lab)}"></label><a href="#${LV.pre}${esc(r)}">${esc(lab)}</a></li>`; }).join('')}</ul></section>`; }).join('')}
  </div></div></section>`;
  $$('.weeks input').forEach(c => c.onchange = () => { if (c.checked) PLANS[c.dataset.r] = 1; else delete PLANS[c.dataset.r]; save(); viewPlan(); });
}
function viewTips() {
  app.innerHTML = `
  <section class="band head h-learn"><div class="wrap">
    <p class="crumbs"><a href="#${LV.pre}learn">Bài học</a> › Mẹo phòng thi</p>
    <h1>Mẹo phòng thi ${LV.name}</h1>
    <p class="lead">Những điều nên nhớ trước và trong ngày thi. Mẹo riêng cho từng phần nằm trong mục <a href="#${LV.pre}learn">Bài học</a>.</p>
  </div></section>
  <section class="band"><div class="wrap"><div class="tipgrid">
    ${TIPS.map(g => `<section class="tipcard" style="--c1:${g.c}"><h2>${esc(g.h)}</h2><ul>${g.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}
  </div></div></section>`;
}

// ---------- Ngữ pháp ----------
function viewGrammar() {
  app.innerHTML = `
  <section class="band head h-gram"><div class="wrap">
    <p class="crumbs"><a href="#${LV.key}">${LV.name}</a> › Ngữ pháp</p>
    <h1>Ngữ pháp ${LV.name}</h1>
    <p class="lead">${GR.length} chủ điểm hay gặp trong đề ${LV.name}. Mỗi chủ điểm có giải thích tiếng Việt, cấu trúc, ví dụ có giọng đọc, lỗi hay gặp và bài luyện chấm điểm ngay.</p>
  </div></section>
  <section class="band"><div class="wrap">
    <ol class="glist">${GR.map((g, i) => { const v = pct('g-' + g.id); return `<li><a href="#${LV.pre}grammar-${g.id}"><span class="gnum">${i + 1}</span><span class="gtt"><b>${esc(g.t)}</b><small lang="en">${esc(g.en)}</small></span><span class="gres${v != null ? ' done' : ''}">${v != null ? v + '%' : 'Chưa luyện'}</span></a></li>`; }).join('')}</ol>
  </div></section>`;
}
function viewGTopic(id) {
  const g = GR.find(x => x.id === id); if (!g) return notFound();
  const i = GR.indexOf(g), nx = GR[i + 1], u = ++UID;
  app.innerHTML = `
  <section class="band head h-gram slim"><div class="wrap">
    <p class="crumbs"><a href="#${LV.pre}grammar">Ngữ pháp</a> › ${i + 1}/${GR.length}</p>
    <h1>${esc(g.t)} <small lang="en">${esc(g.en)}</small></h1>
  </div></section>
  <section class="band"><div class="wrap">
    <div class="gcols">
      <div>
        <h2 class="gh">Khi nào dùng?</h2>
        <ul class="guse">${g.use.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <h2 class="gh">Cấu trúc</h2>
        <div class="gform">${g.form.map(([l, f]) => `<div class="frm"><b>${esc(l)}</b><span lang="en">${esc(f)}</span></div>`).join('')}</div>
        ${g.note ? `<p class="gnote">${esc(g.note)}</p>` : ''}
      </div>
      <div>
        <h2 class="gh">Ví dụ</h2>
        <ul class="gex">${g.ex.map(([en, vi]) => `<li><button type="button" class="ic say" data-t="${esc(en)}" aria-label="Nghe câu ví dụ">${ICON.spk}</button><span><b lang="en">${esc(en)}</b><small>${esc(vi)}</small></span></li>`).join('')}</ul>
        <div class="gwarn"><b>Lỗi hay gặp</b><p>${esc(g.mistake)}</p></div>
        <p class="gexam"><b>Gặp trong đề:</b> ${esc(g.exam)}</p>
      </div>
    </div>
  </div></section>
  <section class="band work"><div class="wrap">
    <section class="part">
      <header class="ph"><span class="tag">Luyện tập</span><div><h2>${g.qs.length} câu</h2><p class="instr">Chọn đáp án đúng, hoặc viết dạng đúng của từ trong ngoặc.</p></div></header>
      <ol class="qs gq">${g.qs.map((q, j) => {
        const blank = q.o ? '<span class="blank">_____</span>' : txt(j + 1, 'mid');
        const qt = q.q.includes('___') ? esc(q.q).replace('___', blank) : esc(q.q);
        return `<li><span class="no">${j + 1}</span><div class="qt"><p lang="en">${qt}</p>${q.o ? `<div class="pills">${q.o.map((o, k) => `<label class="pill"><input type="radio" name="g${u}_${j}" value="${k}"><span lang="en">${esc(o)}</span></label>`).join('')}</div>` : ''}</div></li>`;
      }).join('')}</ol>
      <div class="out" aria-live="polite"></div>
    </section>
    <div class="actions">
      <button type="button" class="btn big check">Kiểm tra</button>
      <button type="button" class="btn ghost redo">Làm lại</button>
      ${nx ? `<a class="btn ghost" href="#${LV.pre}grammar-${nx.id}">Tiếp: ${esc(nx.t)} →</a>` : '<a class="btn ghost" href="#${LV.pre}grammar">Về danh sách</a>'}
    </div>
  </div></section>`;
  $('.gex').addEventListener('click', e => { const b = e.target.closest('.say'); if (b) say1(b.dataset.t, 'N'); });
  const lis = $$('.gq > li');
  $('.check').onclick = () => {
    const res = grade(g.qs.map((q, j) => {
      const li = lis[j];
      if (q.o) { const v = $('input:checked', li); return { node: li, ok: !!v && +v.value === q.a, answer: q.o[q.a] }; }
      return { node: li, ok: same($('input', li).value, q.a), answer: q.a[0] };
    }));
    $('.part .out').innerHTML = banner(res.s, res.m);
    keep('g-' + g.id, res.s, res.m);
    $('.part .out').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  $('.redo').onclick = () => viewGTopic(id);
}

function notFound() { app.innerHTML = `<section class="band"><div class="wrap"><h1>Không tìm thấy trang</h1><p><a class="btn" href="#${LV.key}">Về Góc học ${LV.name}</a></p></div></section>`; }

// ---------- Điều hướng ----------
const ROUTES = [
  [/^(home)?$/, () => viewHome(), 'home'],
  [/^hub$/, () => viewHub(), 'hub'],
  [/^vocab$/, () => viewVocab(), 'vocab'],
  [/^vocab-([a-z]+)$/, m => viewTopic(m[1]), 'vocab'],
  [/^learn$/, () => viewLearn(), 'learn'],
  [/^learn-([a-z]+\d)$/, m => viewLesson(m[1]), 'learn'],
  [/^plan$/, () => viewPlan(), 'learn'],
  [/^tips$/, () => viewTips(), 'learn'],
  [/^grammar$/, () => viewGrammar(), 'grammar'],
  [/^grammar-([a-z-]+)$/, m => viewGTopic(m[1]), 'grammar'],
  [/^(rw|ls|sp)$/, m => viewSkill(m[1]), 1],
  [/^(rw|ls|sp)(\d)-(t\d+)$/, m => viewPart(m[1], +m[2], m[3]), 1],
  [/^mock$/, () => viewMock(), 'mock'],
  [/^mock-(t\d+)-(rw|ls)$/, m => viewMockRun(m[1], m[2]), 'mock'],
  [/^account$/, () => window.viewAccount ? window.viewAccount(app) : notFound(), 'account'],
  [/^about$/, () => window.viewAbout ? window.viewAbout(app) : notFound(), 'about']
];
const NEUTRAL = new Set(['home', 'account', 'about']); // trang chung, không đổi trình độ
function route() {
  T.stop(); clearInterval(timer);
  let h = decodeURIComponent(location.hash.slice(1));
  // #movers, #flyers = trang trình độ; #m-… = trang Movers; còn lại = Flyers (giữ đường dẫn cũ).
  if (h === 'movers' || h === 'flyers') { setLevel(h); h = 'hub'; }
  else if (h.startsWith('m-')) { setLevel('movers'); h = h.slice(2); }
  else if (h && !NEUTRAL.has(h)) setLevel('flyers');
  else if (!LV) setLevel('flyers');
  $$('.lvsw a').forEach(a => a.classList.toggle('on', !!h && !NEUTRAL.has(h) && a.dataset.lv === LV.key));
  for (const [re, fn, nav] of ROUTES) {
    const m = h.match(re);
    if (m) {
      fn(m);
      const k = nav === 1 ? m[1] : nav;
      $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.k === k));
      window.scrollTo(0, 0);
      return;
    }
  }
  notFound();
}
addEventListener('hashchange', e => { window.CCPrev = decodeURIComponent(e.oldURL.split('#')[1] || 'home'); route(); });
// Cầu nối cho cloud.js (đăng nhập, đồng bộ tiến độ).
window.CC = { get S() { return S; }, setS(x, quiet) { S = x; S.best = S.best || {}; S.known = S.known || {}; S.plan = S.plan || {}; S.lv = S.lv || {}; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} setLevel(LV.key); if (!quiet) route(); }, route, esc };
route();
}
