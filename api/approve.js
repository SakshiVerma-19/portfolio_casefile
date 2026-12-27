import crypto from 'node:crypto';

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const APPROVAL_SECRET = process.env.APPROVAL_SECRET;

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

function verifyToken(id, action, provided) {
  if (!APPROVAL_SECRET || !provided) return false;
  const expected = crypto
    .createHmac('sha256', APPROVAL_SECRET)
    .update(`${id}:${action}`)
    .digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(provided), 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPage(title, message, accent = '#3F5243') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)} — Case File: Sakshi</title>
</head>
<body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#131412;color:#E4E2DF;font-family:ui-sans-serif,system-ui,sans-serif;padding:24px;">
  <div style="max-width:460px;width:100%;background:#1F201E;border:1px solid #434843;border-top:4px solid ${accent};border-radius:6px;padding:28px;text-align:center;">
    <p style="font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#B7CCB9;margin:0 0 8px;">Case File: Sakshi</p>
    <h1 style="margin:0 0 12px;font-size:22px;color:#F4EFE6;">${escapeHtml(title)}</h1>
    <p style="margin:0 0 24px;font-size:14px;line-height:1.5;color:#C3C8C1;">${escapeHtml(message)}</p>
    <a href="/" style="display:inline-block;background:${accent};color:#FFFFFF;text-decoration:none;padding:10px 20px;border-radius:4px;font-size:12px;letter-spacing:1px;text-transform:uppercase;font-weight:600;">Back to Portfolio</a>
  </div>
</body>
</html>`;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).send('Method not allowed');
  }

  if (!REDIS_URL || !REDIS_TOKEN || !APPROVAL_SECRET) {
    res.setHeader('Content-Type', 'text/html');
    return res
      .status(500)
      .send(renderPage('Not Configured', 'Missing server environment variables.', '#8B2626'));
  }

  const { id, action, token } = req.query || {};
  if (!id || (action !== 'approve' && action !== 'reject') || !token) {
    res.setHeader('Content-Type', 'text/html');
    return res
      .status(400)
      .send(renderPage('Invalid Link', 'The approval link is missing required parameters.', '#8B2626'));
  }

  if (!verifyToken(String(id), String(action), String(token))) {
    res.setHeader('Content-Type', 'text/html');
    return res
      .status(403)
      .send(renderPage('Unauthorized', 'This approval link is invalid or tampered with.', '#8B2626'));
  }

  try {
    const pendingKey = `notes:pending:${id}`;
    const existing = await redisCommand(['GET', pendingKey]);

    if (!existing.result) {
      res.setHeader('Content-Type', 'text/html');
      return res
        .status(404)
        .send(renderPage('Already Handled', 'This note was already approved, rejected, or expired.', '#5A605A'));
    }

    if (action === 'reject') {
      await redisCommand(['DEL', pendingKey]);
      res.setHeader('Content-Type', 'text/html');
      return res
        .status(200)
        .send(renderPage('Note Rejected', 'The submitted note has been discarded and will not appear on your site.', '#8B2626'));
    }

    await redisCommand(['RPUSH', 'notes:approved', existing.result]);
    await redisCommand(['DEL', pendingKey]);

    res.setHeader('Content-Type', 'text/html');
    return res
      .status(200)
      .send(renderPage('Note Approved!', 'This sticky note is now live on your portfolio for all visitors to see.', '#3F5243'));
  } catch (err) {
    console.error('Approval error:', err);
    res.setHeader('Content-Type', 'text/html');
    return res
      .status(500)
      .send(renderPage('Server Error', 'Something went wrong while processing this note.', '#8B2626'));
  }
}
