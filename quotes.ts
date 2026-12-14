import express, { type ErrorRequestHandler, type RequestHandler } from 'express';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';
import { categories, issue, type Field, limits } from './src/quote.ts';

type Quote = Record<Field | 'category', string>;
const inbox = 'info@noxstdio.com';

export function quoteMail(data: Quote) {
  return {
    from: inbox,
    to: inbox,
    subject: 'New NOX Studio quote request',
    text: [
      'Name: ' + data.name,
      'Email: ' + data.email,
      'Project: ' + data.category,
      '',
      data.message,
    ].join('\n'),
    disableFileAccess: true,
    disableUrlAccess: true,
  };
}

async function deliver(data: Quote) {
  const { SMTP_HOST, SMTP_USER, SMTP_PASSWORD, SMTP_PORT = '465' } = process.env;
  if (!SMTP_HOST || !SMTP_PASSWORD || !SMTP_USER || !['465', '587'].includes(SMTP_PORT))
    throw Error('Missing mail configuration');
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_PORT === '465',
    requireTLS: true,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    tls: { minVersion: 'TLSv1.2' },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 15000,
  });
  const info = await transport.sendMail(quoteMail(data));
  if (!info.accepted.length) throw Error('Mail rejected');
}

export function quoteRoute(send = deliver) {
  const router = express.Router();
  router.use((_req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  const check: RequestHandler = (req, res, next) => {
    if (!req.is('application/json')) {
      res.sendStatus(415);
      return;
    }
    if (
      req.get('Origin') !== req.protocol + '://' + req.get('Host') ||
      (req.get('Sec-Fetch-Site') && req.get('Sec-Fetch-Site') !== 'same-origin')
    ) {
      res.sendStatus(403);
      return;
    }
    next();
  };
  router.post(
    '/',
    rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: true, legacyHeaders: false }),
    check,
    express.json({ limit: '16kb', inflate: false }),
    async (req, res) => {
      const data = req.body;
      if (
        !data ||
        typeof data !== 'object' ||
        Array.isArray(data) ||
        data.website !== '' ||
        Object.keys(data).length !== 5 ||
        !categories.includes(data.category)
      ) {
        res.sendStatus(400);
        return;
      }
      const fields = Object.keys(limits) as Field[];
      if (fields.some((key) => typeof data[key] !== 'string' || issue(key, data[key]))) {
        res.sendStatus(400);
        return;
      }
      try {
        await send({
          name: data.name.trim(),
          email: data.email.trim(),
          category: data.category,
          message: data.message.trim(),
        });
        res.json({ success: true });
      } catch {
        res.status(503).json({ success: false });
      }
    },
  );
  const malformed: ErrorRequestHandler = (err, _req, res, _next) => {
    res.sendStatus(err.status === 413 ? 413 : err.status === 415 ? 415 : 400);
  };
  router.use(malformed);
  router.use((_req, res) => {
    res.sendStatus(405);
  });
  return router;
}
