// Cất Cánh — trang giới thiệu, liên hệ và góp ý (#about).
{
const MAIL = 'haibac@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/ronalbac/';
const KINDS = [['gop-y', 'Góp ý chung'], ['loi', 'Báo lỗi (sai đáp án, lỗi chính tả, trang không chạy…)'], ['y-tuong', 'Ý tưởng / muốn có thêm bài'], ['khac', 'Khác']];

function viewAbout(app) {
  app.innerHTML = `<section class="band"><div class="wrap narrow about">
    <h1>Về Cất Cánh</h1>
    <p class="lead">Một trang web ra đời từ một vấn đề rất đời thường: <b>bận quá, không có thời gian kèm con học.</b></p>

    <h2>Chuyện là thế này…</h2>
    <p>Ban ngày đi làm, tối về mở máy họp tiếp, cuối tuần thì… cũng họp nốt. Trong khi đó, kỳ thi Movers, Flyers cứ đến gần từng ngày.</p>
    <p>Thế là nảy ra một ý tưởng nghe rất hợp lý: <i>không có thời gian dạy con, thì làm hẳn một trang web cho con tự học.</i></p>
    <p>Làm web có tốn thời gian hơn ngồi dạy không? Có, và tốn hơn nhiều. Nhưng bù lại, web không bao giờ mệt, không bao giờ cáu, và giảng lại lần thứ mười lăm vẫn vui vẻ y như lần đầu. 😄</p>

    <h2>Trong Cất Cánh có gì?</h2>
    <p>Bốn trình độ: <a href="#movers">Movers</a>, <a href="#flyers">Flyers</a>, <a href="#ket">KET</a> và <a href="#pet">PET</a>. Mỗi trình độ có:</p>
    <ul class="ablist">
      <li>📚 <b>Từ vựng theo chủ đề</b>, có hình và phát âm.</li>
      <li>🧩 <b>Ngữ pháp</b> giải thích bằng tiếng Việt, có bài luyện ngay sau đó.</li>
      <li>🎬 <b>Bài học cách làm từng phần</b> kèm mẹo; Movers và Flyers có thêm video tiếng Anh, phụ đề tiếng Việt.</li>
      <li>✍️ <b>Luyện từng phần</b> Reading &amp; Writing, Listening, Speaking.</li>
      <li>⏱️ <b>Đề thi thử</b> có tính giờ, chấm điểm, ước tính số khiên (Movers, Flyers) hoặc điểm thang Cambridge (KET, PET).</li>
      <li>☁️ <b>Lưu tiến độ</b> trên máy, hoặc <a href="#account">trong tài khoản</a> để học tiếp trên máy khác.</li>
    </ul>
    <p>Tất cả bài luyện đều do Cất Cánh tự biên soạn theo cấu trúc bài thi, không sao chép đề thi chính thức. Trang không liên kết với Cambridge University Press &amp; Assessment. Miễn phí và không quảng cáo.</p>

    <h2>Liên hệ</h2>
    <div class="acbox abcontact">
      <p>Người làm web là một phụ huynh, kiêm "giáo viên bất đắc dĩ", kiêm lập trình viên buổi tối.</p>
      <p><a class="btn" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a> <a class="btn ghost" href="mailto:${MAIL}">✉ ${MAIL}</a></p>
    </div>

    <h2 id="gopy">Góp ý để Cất Cánh tốt hơn</h2>
    <p>Thấy đáp án sai, chữ bị lỗi, bài quá khó, hay muốn có thêm chủ đề nào? Viết vài dòng ở đây nhé. Mọi góp ý đều được đọc, kể cả góp ý chê. 🙏</p>
    <form class="authf abform" id="fb">
      <label>Loại góp ý<select class="txt" name="kind">${KINDS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
      <label>Nội dung<textarea class="txt" name="msg" rows="5" minlength="3" maxlength="2000" required placeholder="Ví dụ: Đề thi thử 2, phần Listening câu 3 hình như đáp án chưa đúng…"></textarea></label>
      <label>Email hoặc số Zalo để trả lời (không bắt buộc)<input class="txt" name="contact" maxlength="200" autocomplete="email"></label>
      <p class="small">Nếu bé gửi góp ý, bé nhờ bố mẹ điền phần liên hệ nhé.</p>
      <button class="btn" type="submit">Gửi góp ý</button>
      <p class="amsg" role="status"></p>
    </form>
  </div></section>`;

  if (window.CCGopy) { window.CCGopy = false; setTimeout(() => document.getElementById('gopy').scrollIntoView({ behavior: 'smooth' }), 50); }
  const f = document.getElementById('fb'), say = f.querySelector('.amsg'), btn = f.querySelector('button');
  f.onsubmit = async e => {
    e.preventDefault();
    const msg = f.msg.value.trim(), contact = f.contact.value.trim();
    if (msg.length < 3) { say.className = 'amsg'; say.textContent = 'Viết thêm vài chữ nữa nhé.'; f.msg.focus(); return; }
    const row = { kind: f.kind.value, message: msg, contact: contact || null, page: (window.CCPrev || '').slice(0, 100) || null };
    btn.disabled = true; say.className = 'amsg ok'; say.textContent = 'Đang gửi…';
    try {
      if (!window.ccFeedback) throw new Error('offline');
      await window.ccFeedback(row);
      f.reset(); say.className = 'amsg ok'; say.textContent = 'Đã gửi! Cảm ơn bạn đã giúp Cất Cánh bay cao hơn. ✈️';
    } catch (err) {
      const body = encodeURIComponent(`[${f.kind.selectedOptions[0].text}]\n\n${msg}${contact ? `\n\nLiên hệ: ${contact}` : ''}`);
      say.className = 'amsg';
      say.innerHTML = `Chưa gửi được (mạng có vấn đề). Bạn có thể <a href="mailto:${MAIL}?subject=${encodeURIComponent('Góp ý Cất Cánh')}&body=${body}">gửi qua email</a> thay thế.`;
    } finally { btn.disabled = false; }
  };
}
window.viewAbout = viewAbout;
document.addEventListener('click', e => {
  if (!e.target.closest('[data-gopy]')) return;
  if (location.hash === '#about') { e.preventDefault(); document.getElementById('gopy').scrollIntoView({ behavior: 'smooth' }); }
  else window.CCGopy = true;
});
if (location.hash === '#about') window.CC.route(); // app.js chạy trước khi about.js sẵn sàng
}
