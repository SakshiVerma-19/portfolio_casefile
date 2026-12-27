import crypto from 'node:crypto';

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const RESEND_API_KEY = process.env.RESEND_API_KEY;
const APPROVAL_SECRET = process.env.APPROVAL_SECRET;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'sakshi.ve@outlook.com';
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || 'Case File <onboarding@resend.dev>';

function hasRedisConfig() {
  return Boolean(REDIS_URL && REDIS_TOKEN);
}

async function redisCommand(command) {
  const res = await fetch(REDIS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });
  if (!res.ok) {
    throw new Error(`Redis error: ${res.status}`);
  }
  return res.json();
}

function signToken(id, action) {
  return crypto
    .createHmac('sha256', APPROVAL_SECRET)
    .update(`${id}:${action}`)
    .digest('hex');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getBaseUrl(req) {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  return `${proto}://${host}`;
}

export default async function handler(req, res) {
  if (req.method === 'GET') {
    if (!hasRedisConfig()) {
      return res.status(200).json({ notes: [] });
    }
    try {
      const data = await redisCommand(['LRANGE', 'notes:approved', 0, -1]);
      const raw = Array.isArray(data.result) ? data.result : [];
      const notes = raw
        .map((item) => {
          try {
            return JSON.parse(item);
          } catch {
            return null;
          }
        })
        .filter(Boolean);
      return res.status(200).json({ notes });
    } catch (err) {
      console.error('Failed to load approved notes:', err);
      return res.status(200).json({ notes: [] });
    }
  }

  if (req.method === 'POST') {
    if (!hasRedisConfig() || !RESEND_API_KEY || !APPROVAL_SECRET) {
      return res.status(503).json({
        error: 'Note approval service is not configured yet.',
      });
    }

    const body =
      typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const rawNote = String(body.note || '').trim().slice(0, 140);
    const rawAuthor = String(body.alias || '').trim().slice(0, 32) || 'Anonymous';

    if (!rawNote) {
      return res.status(400).json({ error: 'Note text is required.' });
    }

    const formattedText = rawNote.startsWith('"') ? rawNote : `"${rawNote}"`;
    const id = crypto.randomUUID();
    const record = {
      id,
      text: formattedText,
      author: `— ${rawAuthor}`,
      createdAt: new Date().toISOString(),
    };

    try {
      // Save pending note for 14 days
      await redisCommand([
        'SET',
        `notes:pending:${id}`,
        JSON.stringify(record),
        'EX',
        1209600,
      ]);

      const baseUrl = getBaseUrl(req);
      const approveToken = signToken(id, 'approve');
      const rejectToken = signToken(id, 'reject');
      const approveUrl = `${baseUrl}/api/approve?id=${encodeURIComponent(
        id
      )}&action=approve&token=${approveToken}`;
      const rejectUrl = `${baseUrl}/api/approve?id=${encodeURIComponent(
        id
      )}&action=reject&token=${rejectToken}`;

      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: FROM_EMAIL,
          to: [ADMIN_EMAIL],
          subject: 'New Sticky Note Pending Approval — Case File: Sakshi',
          html: `
            <div style="font-family: ui-sans-serif, system-ui, sans-serif; max-width: 520px; margin: 0 auto; background: #131412; color: #E4E2DF; padding: 24px; border-radius: 6px; border: 1px solid #434843;">
              <p style="font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #FFB3AE; margin: 0 0 8px;">Case File: Sakshi // Pending Verdict</p>
              <h2 style="margin: 0 0 16px; color: #F4EFE6;">New Sticky Note Submitted</h2>
              <div style="background: #F5E581; color: #1B1C1A; padding: 16px; border-radius: 4px; margin-bottom: 20px;">
                <p style="margin: 0 0 8px; font-size: 15px; line-height: 1.5;">${escapeHtml(formattedText)}</p>
                <p style="margin: 0; font-size: 12px; color: #434843; text-align: right; font-style: italic;">— ${escapeHtml(rawAuthor)}</p>
              </div>
              <div style="display: flex; gap: 12px;">
                <a href="${approveUrl}" style="display: inline-block; background: #3F5243; color: #FFFFFF; text-decoration: none; padding: 10px 20px; border-radius: 4px; font-weight: 600; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Approve &amp; Publish</a>
                <a href="${rejectUrl}" style="display: inline-block; background: #8B2626; color: #FFFFFF; text-decoration: none; padding: 10px 20px; border-radius: 4px; font-weight: 600; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">Reject</a>
              </div>
            </div>
          `,
        }),
      });

      if (!emailRes.ok) {
        await redisCommand(['DEL', `notes:pending:${id}`]);
        throw new Error(`Email send failed: ${emailRes.status}`);
      }

      return res.status(201).json({ ok: true, id });
    } catch (err) {
      console.error('Failed to submit note:', err);
      return res.status(500).json({ error: 'Could not send note for approval.' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
