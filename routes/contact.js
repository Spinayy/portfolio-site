const express = require('express');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const router = express.Router();

const DATA_DIR = path.join(__dirname, '..', 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(MESSAGES_FILE)) fs.writeFileSync(MESSAGES_FILE, '[]');
}

function saveMessageLocally(message) {
  ensureDataFile();
  const all = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));
  all.push(message);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(all, null, 2));
}

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    // Fail fast instead of hanging the request if SMTP creds/host are wrong
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// POST /api/contact  { name, email, message }
router.post('/', async (req, res) => {
  const { name, email, message, website } = req.body || {};

  // honeypot field ("website") - real users never fill this in, bots do
  if (website) return res.status(200).json({ ok: true });

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Name, email, and message are all required.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ ok: false, error: 'That email address doesn\'t look right.' });
  }
  if (message.length > 5000) {
    return res.status(400).json({ ok: false, error: 'Message is too long.' });
  }

  const entry = { name, email, message, receivedAt: new Date().toISOString() };

  try {
    const transporter = getTransporter();
    const to = process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER;

    if (transporter && to) {
      await transporter.sendMail({
        from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
        to,
        replyTo: email,
        subject: `New message from ${name} (portfolio site)`,
        text: message,
        html: `<p><strong>From:</strong> ${name} (${email})</p><p>${message.replace(/\n/g, '<br>')}</p>`,
      });
      entry.delivered = true;
    } else {
      // No SMTP configured yet — don't fail the request, just log it so
      // the site is usable immediately after cloning.
      entry.delivered = false;
      console.log('[contact] SMTP not configured — message saved locally instead:', entry);
    }

    saveMessageLocally(entry);
    res.json({ ok: true, delivered: entry.delivered });
  } catch (err) {
    console.error('[contact] Failed to send email:', err.message);
    saveMessageLocally({ ...entry, delivered: false, error: err.message });
    // Still return ok so the user isn't shown a scary error for what's usually
    // a config issue on the owner's side — the message is safely saved either way.
    res.json({ ok: true, delivered: false });
  }
});

module.exports = router;
