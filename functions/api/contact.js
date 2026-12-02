const RECIPIENT_EMAIL = 'info@hayfordinternational.com';
const DEFAULT_FROM_EMAIL = 'Hayford International GK <info@hayfordinternational.com>';

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON request body.' }, 400);
  }

  // Honeypot check: silently accept to avoid tipping off automated bots.
  if (payload.website && String(payload.website).trim() !== '') {
    return jsonResponse({ ok: true });
  }

  const name = String(payload.name || '').trim();
  const organization = String(payload.organization || '').trim();
  const email = String(payload.email || '').trim();
  const topic = String(payload.topic || 'general').trim();
  const message = String(payload.message || '').trim();
  const lang = payload.lang === 'ja' ? 'ja' : 'en';

  if (!name || name.length > 120) {
    return jsonResponse(
      { ok: false, error: lang === 'ja' ? 'お名前を入力してください。' : 'Please enter your name.' },
      400
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || email.length > 254 || !emailPattern.test(email)) {
    return jsonResponse(
      {
        ok: false,
        error: lang === 'ja' ? '有効なメールアドレスを入力してください。' : 'Please enter a valid email address.',
      },
      400
    );
  }

  if (!message || message.length < 10 || message.length > 5000) {
    return jsonResponse(
      {
        ok: false,
        error:
          lang === 'ja'
            ? 'お問い合わせ内容は10文字以上5000文字以内で入力してください。'
            : 'Please enter a message between 10 and 5,000 characters.',
      },
      400
    );
  }

  if (!env.RESEND_API_KEY) {
    return jsonResponse(
      {
        ok: false,
        error:
          lang === 'ja'
            ? 'メール送信設定が完了していません。info@hayfordinternational.com まで直接ご連絡ください。'
            : 'Email service is not configured yet. Please email info@hayfordinternational.com directly.',
      },
      503
    );
  }

  const fromAddress = env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const subject = `[Hayford International] ${topic} inquiry from ${name}`;
  const textBody = [
    `Name: ${name}`,
    `Organization: ${organization || '(Not provided)'}`,
    `Email: ${email}`,
    `Topic: ${topic}`,
    `Language: ${lang}`,
    '',
    'Message:',
    message,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: sans-serif; color: #1a2433; line-height: 1.6;">
      <h2 style="color: #12304F; margin-bottom: 16px;">New Corporate Inquiry</h2>
      <table style="border-collapse: collapse; width: 100%; max-width: 600px; margin-bottom: 20px;">
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Name:</td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Organization:</td><td>${escapeHtml(organization || 'Not provided')}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Email:</td><td>${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Topic:</td><td>${escapeHtml(topic)}</td></tr>
        <tr><td style="padding: 6px 12px 6px 0; font-weight: 600;">Site Language:</td><td>${escapeHtml(lang)}</td></tr>
      </table>
      <div style="padding: 16px; background: #f5f7fa; border-left: 4px solid #B8974E; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [RECIPIENT_EMAIL],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendRes.ok) {
      return jsonResponse(
        {
          ok: false,
          error:
            lang === 'ja'
              ? '送信に失敗しました。info@hayfordinternational.com まで直接ご連絡ください。'
              : 'Failed to send message. Please email info@hayfordinternational.com directly.',
        },
        502
      );
    }

    return jsonResponse({ ok: true });
  } catch {
    return jsonResponse(
      {
        ok: false,
        error:
          lang === 'ja'
            ? '通信エラーが発生しました。時間をおいて再度お試しください。'
            : 'Network error while sending. Please try again shortly.',
      },
      502
    );
  }
}
