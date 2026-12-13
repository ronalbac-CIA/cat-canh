// Cất Cánh — gửi email khi có góp ý mới.
// Trigger trong DB gọi hàm này với {id}. Hàm tự đọc dòng góp ý bằng service role,
// "giành" dòng chưa gửi (mailed_at is null) rồi gửi qua Resend, nên gọi lại nhiều lần cũng chỉ ra 1 email.
// Cần secret RESEND_API_KEY (Supabase → Edge Functions → Secrets).
import { createClient } from 'npm:@supabase/supabase-js@2';

// Resend gói miễn phí (chưa xác minh tên miền) chỉ gửi được tới email chủ tài khoản Resend.
const TO = 'ronalbac@gmail.com';
const FROM = 'Cất Cánh <onboarding@resend.dev>';
const KIND: Record<string, string> = { 'gop-y': 'Góp ý chung', 'loi': 'Báo lỗi', 'y-tuong': 'Ý tưởng', 'khac': 'Khác' };

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('method', { status: 405 });
  const { id } = await req.json().catch(() => ({}));
  if (!Number.isInteger(id)) return new Response('bad id', { status: 400 });
  const key = (Deno.env.get('RESEND_API_KEY') ?? '').trim().replace(/^["']|["']$/g, ''); // bỏ dấu cách / ngoặc lỡ dán kèm
  if (!key) return new Response('RESEND_API_KEY missing', { status: 503 });

  const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: row, error } = await db.from('catcanh_feedback')
    .update({ mailed_at: new Date().toISOString() })
    .eq('id', id).is('mailed_at', null).select().maybeSingle();
  if (error) return new Response(error.message, { status: 500 });
  if (!row) return new Response('already sent or not found');

  let email: string | null = null;
  if (row.user_id) {
    const { data } = await db.auth.admin.getUserById(row.user_id);
    email = data?.user?.email ?? null;
  }
  const kind = KIND[row.kind] ?? row.kind;
  const when = new Date(row.created_at).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
  const text = [
    `Loại: ${kind}`,
    `Lúc: ${when}`,
    `Trang trước đó: ${row.page ?? '—'}`,
    `Liên hệ để lại: ${row.contact ?? '—'}`,
    `Tài khoản Cất Cánh: ${email ?? 'không đăng nhập'}`,
    '',
    row.message,
  ].join('\n');
  const contact = String(row.contact ?? '').trim();
  const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? contact : undefined;

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: FROM, to: [TO], subject: `[Cất Cánh] ${kind}: ${row.message.slice(0, 60)}`,
      text, ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });
  if (!r.ok) {
    await db.from('catcanh_feedback').update({ mailed_at: null }).eq('id', id); // để gửi lại được
    // Chỉ ghi hình dạng khóa (độ dài, có bắt đầu bằng re_ không), không ghi khóa.
    return new Response(`resend ${r.status}: ${await r.text()} [key len=${key.length}, re_=${key.startsWith('re_')}]`, { status: 502 });
  }
  return new Response('sent');
});
