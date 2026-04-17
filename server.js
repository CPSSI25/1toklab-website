require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

const app = express();
const port = Number(process.env.PORT || 3001);
const contactTo = process.env.CONTACT_TO || 'admin26@1toklab.com';
const allowedOrigin = process.env.ALLOWED_ORIGIN || 'https://1toklab.com';

app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));
app.use(express.json({ limit: '200kb' }));
app.use(express.urlencoded({ extended: false }));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, message: 'Too many requests. Please try again shortly.' }
}));

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && (origin === allowedOrigin || origin === allowedOrigin.replace('https://', 'http://') || origin === 'https://www.1toklab.com' || origin === 'http://www.1toklab.com')) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS, GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

function clean(value, max = 2000) {
  return String(value || '').replace(/[<>]/g, '').trim().slice(0, max);
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function createTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = String(process.env.SMTP_SECURE || 'true') === 'true';
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error('SMTP environment variables are incomplete.');
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass }
  });
}

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: '1toklab-contact-api' });
});

app.post('/api/contact', async (req, res) => {
  try {
    const honeypot = clean(req.body.website || '', 120);
    if (honeypot) {
      return res.status(400).json({ ok: false, message: 'Spam validation failed.' });
    }

    const name = clean(req.body.name, 120);
    const email = clean(req.body.email, 160).toLowerCase();
    const organisation = clean(req.body.organisation, 160);
    const interest = clean(req.body.interest, 160);
    const message = clean(req.body.message, 4000);

    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, message: 'Name, email, and message are required.' });
    }

    if (!validateEmail(email)) {
      return res.status(400).json({ ok: false, message: 'Please provide a valid email address.' });
    }

    const transporter = createTransport();
    await transporter.sendMail({
      from: `1tokLab Website <${process.env.SMTP_USER}>`,
      to: contactTo,
      replyTo: `${name} <${email}>`,
      subject: `New website enquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Organisation: ${organisation || 'Not provided'}`,
        `Area of interest: ${interest || 'Not selected'}`,
        '',
        'Project message:',
        message
      ].join('\n'),
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#0f172a">
          <h2>New Website Enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Organisation:</strong> ${organisation || 'Not provided'}</p>
          <p><strong>Area of interest:</strong> ${interest || 'Not selected'}</p>
          <p><strong>Project message:</strong></p>
          <div style="white-space:pre-wrap;border:1px solid #cbd5e1;padding:12px;border-radius:8px;background:#f8fafc">${message}</div>
        </div>
      `
    });

    res.json({ ok: true, message: 'Thank you. Your enquiry has been sent successfully.' });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ ok: false, message: 'The enquiry could not be sent at this time. Please email admin26@1toklab.com directly.' });
  }
});

app.listen(port, '127.0.0.1', () => {
  console.log(`1tokLab contact API listening on http://127.0.0.1:${port}`);
});
