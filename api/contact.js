const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_LENGTHS = {
  name: 120,
  email: 254,
  subject: 160,
  message: 5000,
};
const CONTACT_EMAIL = 'ketinenipavan@gmail.com';
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitBuckets = new Map();

function getClientIp(req) {
  const forwardedIp = req.headers['x-real-ip'];
  const ip = Array.isArray(forwardedIp) ? forwardedIp[0] : forwardedIp;
  return ip || req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip, now) {
  for (const [bucketIp, bucket] of rateLimitBuckets) {
    if (now - bucket.startedAt >= RATE_LIMIT_WINDOW_MS) {
      rateLimitBuckets.delete(bucketIp);
    }
  }

  const bucket = rateLimitBuckets.get(ip);
  if (!bucket || now - bucket.startedAt >= RATE_LIMIT_WINDOW_MS) {
    if (!bucket && rateLimitBuckets.size >= 1000) {
      rateLimitBuckets.delete(rateLimitBuckets.keys().next().value);
    }
    rateLimitBuckets.set(ip, { startedAt: now, count: 1 });
    return false;
  }

  bucket.count += 1;
  return bucket.count > RATE_LIMIT_MAX_REQUESTS;
}

function sanitize(value, field) {
  const allowedControls =
    field === 'message'
      ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
      : /[\u0000-\u001F\u007F]/g;
  return value.replace(allowedControls, '').trim();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const now = Date.now();
  const ip = getClientIp(req);
  if (isRateLimited(ip, now)) {
    return res.status(429).json({ error: 'Too many submissions. Please try again later.' });
  }

  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Please provide valid contact details.' });
  }

  if (
    req.body.website !== undefined &&
    (typeof req.body.website !== 'string' || req.body.website.trim())
  ) {
    return res.status(400).json({ error: 'Unable to process this submission.' });
  }

  const { name, email, subject, message } = req.body;
  const values = { name, email, subject, message };
  const trimmed = {};

  for (const [field, maxLength] of Object.entries(MAX_LENGTHS)) {
    if (typeof values[field] !== 'string') {
      return res.status(400).json({ error: 'Please complete all required fields.' });
    }

    trimmed[field] = sanitize(values[field], field);
    if (trimmed[field].length > maxLength) {
      return res.status(400).json({ error: `${field} is too long.` });
    }
  }

  if (
    trimmed.name.length < 2 ||
    trimmed.email.length === 0 ||
    !EMAIL_PATTERN.test(trimmed.email) ||
    trimmed.subject.length < 3 ||
    trimmed.message.length < 10
  ) {
    return res.status(400).json({ error: 'Please provide valid values for all required fields.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error('Contact email service is missing RESEND_API_KEY or RESEND_FROM_EMAIL.');
    return res.status(503).json({
      error: 'Contact email delivery is temporarily unavailable. Please try again later.',
    });
  }

  const submittedAt = new Date(now).toISOString();
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [CONTACT_EMAIL],
        reply_to: trimmed.email,
        subject: `New Portfolio Contact: ${trimmed.subject}`,
        text: [
          'Visitor Contact Details:',
          '',
          `Name: ${trimmed.name}`,
          `Email: ${trimmed.email}`,
          `Subject: ${trimmed.subject}`,
          '',
          'Message:',
          trimmed.message,
          '',
          `Submission Date: ${submittedAt}`,
        ].join('\n'),
      }),
    });

    if (!response.ok) {
      console.error(`Resend rejected contact email with status ${response.status}.`);
      return res.status(502).json({
        error: 'Unable to deliver your message right now. Please try again later.',
      });
    }
  } catch (error) {
    console.error('Contact email request failed:', error);
    return res.status(502).json({
      error: 'Unable to deliver your message right now. Please try again later.',
    });
  }

  return res.status(200).json({ message: 'Your message has been sent.' });
}
