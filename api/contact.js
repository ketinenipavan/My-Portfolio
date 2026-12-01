const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_LENGTHS = {
  name: 120,
  email: 254,
  subject: 160,
  message: 5000,
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { name, email, subject, message } = req.body || {};
  const values = { name, email, subject, message };
  const trimmed = {};

  for (const [field, maxLength] of Object.entries(MAX_LENGTHS)) {
    if (typeof values[field] !== 'string') {
      return res.status(400).json({ error: 'Please complete all required fields.' });
    }

    trimmed[field] = values[field].trim();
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
  const to = process.env.CONTACT_TO_EMAIL || 'ketinenipavan@gmail.com';

  if (!apiKey || !from) {
    console.error('Contact email service is missing RESEND_API_KEY or RESEND_FROM_EMAIL.');
    return res.status(503).json({
      error: `The contact form is not configured yet. Please email ${to} directly.`,
    });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: trimmed.email,
        subject: `[Portfolio Contact] ${trimmed.subject}`,
        text: [
          `Name: ${trimmed.name}`,
          `Email: ${trimmed.email}`,
          '',
          trimmed.message,
        ].join('\n'),
      }),
    });

    if (!response.ok) {
      console.error(`Resend rejected contact email with status ${response.status}.`);
      return res.status(502).json({
        error: `Unable to deliver your message right now. Please email ${to} directly.`,
      });
    }
  } catch (error) {
    console.error('Contact email request failed:', error);
    return res.status(502).json({
      error: `Unable to deliver your message right now. Please email ${to} directly.`,
    });
  }

  return res.status(200).json({ message: 'Your message has been sent.' });
}
