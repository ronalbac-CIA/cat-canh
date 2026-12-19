// Cất Cánh — tài khoản & lưu tiến độ online (Supabase Auth + bảng catcanh_progress, mỗi người chỉ đọc/ghi dòng của mình).
// Không có tài khoản thì web vẫn chạy bình thường, tiến độ lưu trên máy.
{
const URL_ = 'https://bvxdetnedbxxquefphfj.supabase.co';
const PUBKEY = 'sb_publishable_asbYM_Kir2escaPL_TzV7Q_B2ZzRBxE'; // khóa công khai (publishable), được bảo vệ bằng RLS
const OWNER = 'catcanh.owner'; // tài khoản sở hữu tiến độ đang lưu trên máy
const SITE = location.origin + location.pathname;
const fromLink = /[?&](code|error)=/.test(location.search); // mở từ link trong email xác nhận / đặt lại mật khẩu
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const acct = document.getElementById('acct');

let sb = null, user = null, state = 'off', timer = null, pushing = false, again = false, recovery = false, flash = '';
try {
  if (window.supabase) sb = window.supabase.createClient(URL_, PUBKEY, { auth: { flowType: 'pkce', detectSessionInUrl: true, persistSession: true } });
} catch (e) { sb = null; }

// ---------- Gộp tiến độ ----------
const ratio = b => (b && b.m ? b.s / b.m : -1);
function mergeBest(a = {}, b = {}) { const o = { ...a }; for (const k in b) if (ratio(b[k]) > ratio(o[k])) o[k] = b[k]; return o; }
function merge(a = {}, b = {}) {
  const o = { best: mergeBest(a.best, b.best), known: { ...(a.known || {}), ...(b.known || {}) }, plan: { ...(a.plan || {}), ...(b.plan || {}) }, lv: {} };
  for (const k of new Set([...Object.keys(a.lv || {}), ...Object.keys(b.lv || {})])) {
    const x = (a.lv || {})[k] || {}, y = (b.lv || {})[k] || {};
    o.lv[k] = { best: mergeBest(x.best, y.best), plan: { ...(x.plan || {}), ...(y.plan || {}) } };
  }
  return o;
}
const empty = () => ({ best: {}, known: {}, plan: {}, lv: {} });

// ---------- Đồng bộ ----------
async function pull() {
  const { data, error } = await sb.from('catcanh_progress').select('data').eq('user_id', user.id).maybeSingle();
  if (error) throw error;
  return data ? data.data : null;
}
async function pushNow() {
  if (!user) return;
  if (pushing) { again = true; return; }
  pushing = true; setState('saving');
  try {
    const { error } = await sb.from('catcanh_progress').upsert({ user_id: user.id, data: window.CC.S, updated_at: new Date().toISOString() });
    if (error) throw error;
    setState('saved');
  } catch (e) { setState('error'); }
  pushing = false;
  if (again) { again = false; pushNow(); }
}
window.cloudPush = () => { if (!user) return; clearTimeout(timer); timer = setTimeout(pushNow, 1500); };
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer) { clearTimeout(timer); timer = null; pushNow(); } });

// Khi đăng nhập: tiến độ trên máy chưa thuộc ai thì gộp vào tài khoản; thuộc tài khoản khác thì không gộp.
async function syncIn() {
  setState('saving');
  try {
    const remote = await pull();
    const owner = localStorage.getItem(OWNER);
    const local = window.CC.S;
    const next = owner && owner !== user.id ? (remote || empty()) : merge(local, remote || {});
    localStorage.setItem(OWNER, user.id);
    window.CC.setS(next);
    await pushNow();
  } catch (e) { setState('error'); }
}

function setUser(u) {
  const was = user && user.id;
  user = u || null;
  window.CCUser = user ? { email: user.email } : null;
  paintHeader();
  if (user && user.id !== was) syncIn();
}
function setState(s) { state = s; paintHeader(); const st = document.getElementById('acst'); if (st) st.innerHTML = stateText(); }
const stateText = () => ({ saving: 'Đang lưu…', saved: '✓ Đã lưu online', error: '⚠ Chưa lưu được — kiểm tra mạng, web sẽ thử lại khi bé làm bài tiếp.' }[state] || '');

function paintHeader() {
  if (!acct) return;
  if (!sb) { acct.hidden = true; return; }
  acct.hidden = false;
  acct.classList.toggle('in', !!user);
  acct.textContent = user ? (state === 'error' ? '⚠ Tài khoản' : '☁ Tài khoản') : 'Đăng nhập';
  acct.title = user ? `Đang đăng nhập: ${user.email}` : 'Đăng nhập để lưu tiến độ online';
}

// ---------- Trang tài khoản ----------
function viewAccount(app) {
  const msg = flash; flash = '';
  if (!sb) {
    app.innerHTML = `<section class="band"><div class="wrap narrow"><h1>Tài khoản</h1><p>Không kết nối được máy chủ tài khoản. Bé vẫn học bình thường, tiến độ lưu trên máy này.</p></div></section>`;
    return;
  }
  if (recovery && user) {
    app.innerHTML = `<section class="band"><div class="wrap narrow"><h1>Đặt mật khẩu mới</h1>
      <form class="authf" id="fnew"><label>Mật khẩu mới (ít nhất 8 ký tự)<input class="txt" type="password" name="pw" minlength="8" autocomplete="new-password" required></label>
      <button class="btn" type="submit">Lưu mật khẩu</button><p class="amsg" role="status"></p></form></div></section>`;
    form('#fnew', async f => {
      const { error } = await sb.auth.updateUser({ password: f.pw.value });
      if (error) throw error;
      recovery = false; flash = 'Đã đổi mật khẩu.'; window.CC.route();
    });
    return;
  }
  if (user) {
    app.innerHTML = `<section class="band"><div class="wrap narrow">
      <p class="crumbs"><a href="#home">Trang chủ</a> › Tài khoản</p>
      <h1>Tài khoản</h1>
      ${msg ? `<p class="okmsg">${esc(msg)}</p>` : ''}
      <div class="acbox">
        <p>Đang đăng nhập: <b>${esc(user.email)}</b></p>
        <p id="acst" class="small">${stateText()}</p>
        <p>Tiến độ của bé (điểm bài luyện, từ đã thuộc, lộ trình) được tự động lưu vào tài khoản. Đăng nhập trên máy khác để học tiếp.</p>
        <div class="cta"><a class="btn" href="#movers">Học Movers</a><a class="btn" href="#flyers">Học Flyers</a><a class="btn" href="#ket">Học KET</a><a class="btn" href="#pet">Học PET</a></div>
      </div>
      <h2>Quản lý</h2>
      <p><button type="button" class="btn ghost" id="out">Đăng xuất</button></p>
      <p class="small">Khi đăng xuất, tiến độ trên máy này được xóa để người khác dùng máy không thấy; tiến độ vẫn còn trong tài khoản.</p>
      <p><button type="button" class="link" id="del">Xóa toàn bộ tiến độ đã lưu online</button></p>
    </div></section>`;
    document.getElementById('out').onclick = async () => {
      clearTimeout(timer); await pushNow();
      await sb.auth.signOut();
      localStorage.removeItem(OWNER); window.CC.setS(empty());
      flash = 'Đã đăng xuất.'; location.hash = '#account'; window.CC.route();
    };
    document.getElementById('del').onclick = async e => {
      if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Bấm lần nữa để xóa vĩnh viễn (không khôi phục được)'; return; }
      const { error } = await sb.from('catcanh_progress').delete().eq('user_id', user.id);
      if (error) { e.target.textContent = 'Chưa xóa được, thử lại sau.'; return; }
      clearTimeout(timer); window.CC.setS(empty());
      flash = 'Đã xóa tiến độ online và trên máy này.'; window.CC.route();
    };
    return;
  }
  app.innerHTML = `<section class="band"><div class="wrap narrow">
    <p class="crumbs"><a href="#home">Trang chủ</a> › Tài khoản</p>
    <h1>Lưu tiến độ online</h1>
    <p class="lead">Tạo tài khoản để lưu điểm, từ đã thuộc và lộ trình học, rồi học tiếp trên máy khác. Không bắt buộc — không đăng nhập thì tiến độ vẫn lưu trên máy này.</p>
    ${msg ? `<p class="okmsg">${esc(msg)}</p>` : ''}
    <div class="authtabs" role="tablist">
      <button type="button" role="tab" data-t="in" aria-selected="true">Đăng nhập</button>
      <button type="button" role="tab" data-t="up" aria-selected="false">Đăng ký</button>
    </div>
    <form class="authf" id="fin">
      <label>Email<input class="txt" type="email" name="em" autocomplete="email" required></label>
      <label>Mật khẩu<input class="txt" type="password" name="pw" autocomplete="current-password" required></label>
      <button class="btn" type="submit">Đăng nhập</button>
      <button class="link" type="button" id="forgot">Quên mật khẩu?</button>
      <p class="amsg" role="status"></p>
    </form>
    <form class="authf" id="fup" hidden>
      <label>Email của phụ huynh<input class="txt" type="email" name="em" autocomplete="email" required></label>
      <label>Mật khẩu (ít nhất 8 ký tự)<input class="txt" type="password" name="pw" minlength="8" autocomplete="new-password" required></label>
      <label class="chk"><input type="checkbox" name="adult" required> Tôi là phụ huynh hoặc người lớn, tạo tài khoản này cho bé. Tài khoản chỉ lưu email và tiến độ học, không lưu tên hay thông tin khác của bé.</label>
      <button class="btn" type="submit">Tạo tài khoản</button>
      <p class="amsg" role="status"></p>
    </form>
  </div></section>`;
  document.querySelectorAll('.authtabs button').forEach(b => b.onclick = () => {
    document.querySelectorAll('.authtabs button').forEach(x => x.setAttribute('aria-selected', x === b));
    document.getElementById('fin').hidden = b.dataset.t !== 'in';
    document.getElementById('fup').hidden = b.dataset.t !== 'up';
  });
  form('#fin', async f => {
    const { error } = await sb.auth.signInWithPassword({ email: f.em.value.trim(), password: f.pw.value });
    if (error) throw error;
  });
  form('#fup', async (f, say) => {
    const { data, error } = await sb.auth.signUp({ email: f.em.value.trim(), password: f.pw.value, options: { emailRedirectTo: SITE, data: { app: 'catcanh' } } });
    if (error) throw error;
    if (!data.session) say('Đã gửi email xác nhận. Mở email, bấm vào đường link, rồi quay lại đây đăng nhập. (Không thấy thì xem thư mục Spam.)', true);
  });
  document.getElementById('forgot').onclick = async () => {
    const f = document.getElementById('fin'), say = sayer(f), em = f.em.value.trim();
    if (!em) { say('Nhập email vào ô Email trước, rồi bấm lại "Quên mật khẩu?".'); f.em.focus(); return; }
    const { error } = await sb.auth.resetPasswordForEmail(em, { redirectTo: SITE });
    say(error ? viErr(error) : 'Nếu email này đã đăng ký, bé sẽ nhận được thư đặt lại mật khẩu.', !error);
  };
}
window.viewAccount = viewAccount;
// Góp ý: ghi vào bảng catcanh_feedback (ai cũng gửi được, không ai đọc được qua API).
window.ccFeedback = async row => {
  if (!sb) throw new Error('offline');
  const { error } = await sb.from('catcanh_feedback').insert(row);
  if (error) throw error;
};

const sayer = f => (t, ok) => { const p = f.querySelector('.amsg'); p.textContent = t; p.classList.toggle('ok', !!ok); };
function form(sel, fn) {
  const f = document.querySelector(sel), say = sayer(f);
  f.onsubmit = async e => {
    e.preventDefault();
    const b = f.querySelector('button[type=submit]'); b.disabled = true; say('Đang xử lý…', true);
    try { await fn(f, say); if (f.querySelector('.amsg').textContent === 'Đang xử lý…') say(''); }
    catch (err) { say(viErr(err)); }
    b.disabled = false;
  };
}
function viErr(e) {
  const m = String((e && (e.code || e.message)) || e).toLowerCase();
  if (m.includes('invalid_credentials') || m.includes('invalid login')) return 'Email hoặc mật khẩu chưa đúng.';
  if (m.includes('email_not_confirmed') || m.includes('not confirmed')) return 'Email chưa được xác nhận. Mở email và bấm đường link xác nhận trước nhé.';
  if (m.includes('user_already_exists') || m.includes('already registered')) return 'Email này đã có tài khoản. Hãy đăng nhập.';
  if (m.includes('weak_password') || m.includes('password should')) return 'Mật khẩu quá yếu. Dùng ít nhất 8 ký tự, có cả chữ và số.';
  if (m.includes('rate') || m.includes('over_email_send')) return 'Gửi quá nhiều lần. Đợi một lúc rồi thử lại.';
  if (m.includes('invalid') && m.includes('email')) return 'Email chưa đúng dạng.';
  if (m.includes('fetch') || m.includes('network')) return 'Không kết nối được. Kiểm tra mạng rồi thử lại.';
  return 'Có lỗi: ' + ((e && e.message) || e);
}

// ---------- Khởi động ----------
paintHeader();
if (location.hash === '#account') window.CC.route(); // app.js chạy trước khi trang tài khoản sẵn sàng
if (fromLink && /error=/.test(location.search + location.hash)) { flash = 'Đường link đã hết hạn hoặc đã dùng rồi. Nếu đã xác nhận email, hãy đăng nhập; nếu chưa, đăng ký lại hoặc bấm Quên mật khẩu.'; history.replaceState(null, '', SITE + '#account'); setTimeout(() => window.CC.route()); }
if (sb) {
  sb.auth.onAuthStateChange((ev, session) => {
    if (ev === 'PASSWORD_RECOVERY') { recovery = true; setTimeout(() => { location.hash = '#account'; window.CC.route(); }); }
    // Đợi ra khỏi callback rồi mới gọi API khác (khuyến nghị của supabase-js).
    setTimeout(() => {
      const prev = user && user.id;
      setUser(session ? session.user : null);
      if (ev === 'SIGNED_IN' && fromLink && location.hash !== '#account') { flash = 'Email đã được xác nhận. Chào mừng bé đến với Cất Cánh!'; location.hash = '#account'; }
      else if ((session ? session.user.id : null) !== prev && location.hash === '#account') window.CC.route();
    });
  });
  if (fromLink) sb.auth.getSession().then(({ data }) => { if (!data.session && !flash) { flash = 'Nếu bé vừa bấm link xác nhận trong email thì email đã được xác nhận. Hãy đăng nhập ở đây.'; location.hash = '#account'; window.CC.route(); } });
  // Lần mở lại trang: kéo tiến độ mới nhất từ máy khác về.
  addEventListener('focus', () => { if (user && !pushing) pull().then(r => { if (r) { const n = merge(window.CC.S, r); if (JSON.stringify(n) !== JSON.stringify(window.CC.S)) { window.CC.setS(n, true); window.cloudPush(); } } }).catch(() => {}); });
}
}
