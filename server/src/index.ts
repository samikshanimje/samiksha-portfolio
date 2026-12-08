import 'dotenv/config';
import cors from 'cors';
import express, { type ErrorRequestHandler } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(100).optional().default(''),
  subject: z.string().trim().max(160).optional().default(''),
  message: z.string().trim().min(10).max(3_000),
  // This field is intentionally invisible to people. Bots that fill it are acknowledged
  // without forwarding anything to the delivery service.
  website: z.string().trim().max(0).optional().default(''),
}).strict();

const jsonParseErrorHandler: ErrorRequestHandler = (error, _request, response, next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    return response.status(400).json({ error: 'Please send a valid JSON request.' });
  }
  return next(error);
};

function normaliseOrigin(value: string): string | null {
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

function configuredOrigins(value: string | undefined): Set<string> {
  return new Set(
    (value ?? '')
      .split(',')
      .map(item => normaliseOrigin(item.trim()))
      .filter((origin): origin is string => Boolean(origin)),
  );
}

function isSafeWebhookUrl(value: string | undefined): value is string {
  if (!value) return false;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export function createApp(environment: NodeJS.ProcessEnv = process.env) {
  const app = express();
  const allowedOrigins = configuredOrigins(environment.ALLOWED_ORIGINS);
  const webhookUrl = isSafeWebhookUrl(environment.CONTACT_WEBHOOK_URL)
    ? environment.CONTACT_WEBHOOK_URL
    : undefined;

  app.disable('x-powered-by');
  app.use(helmet({
    // This API is intentionally read by the separately-hosted Vercel frontend.
    // CORS still permits only the configured origins below.
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  }));
  app.use(express.json({ limit: '20kb' }));
  app.use(jsonParseErrorHandler);
  app.use(cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const normalised = normaliseOrigin(origin);
      return callback(null, Boolean(normalised && allowedOrigins.has(normalised)));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
    maxAge: 86_400,
  }));

  app.get('/api/health', (_request, response) => response.json({ status: 'ok' }));

  app.post(
    '/api/contact',
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 5,
      standardHeaders: true,
      legacyHeaders: false,
      message: { error: 'Too many messages. Please try again later.' },
    }),
    async (request, response) => {
      const parsed = contactSchema.safeParse(request.body);
      if (!parsed.success) {
        return response.status(400).json({ error: 'Please check the form details and try again.' });
      }

      const { website, ...contact } = parsed.data;
      if (website) return response.status(202).json({ ok: true });

      if (!webhookUrl) {
        return response.status(503).json({
          error: 'Contact delivery is not configured.',
          code: 'delivery_unconfigured',
        });
      }

      try {
        const delivery = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...contact, source: 'portfolio' }),
          signal: AbortSignal.timeout(8_000),
        });
        if (!delivery.ok) throw new Error(`Webhook returned ${delivery.status}`);
        return response.status(202).json({ ok: true });
      } catch (error) {
        console.error('Contact delivery failed', error);
        return response.status(502).json({ error: 'Unable to deliver your message right now.' });
      }
    },
  );

  app.use((_request, response) => response.status(404).json({ error: 'Not found' }));
  return app;
}

if (process.env.NODE_ENV !== 'test') {
  const port = Number(process.env.PORT ?? 8787);
  createApp().listen(port, () => console.log(`Portfolio API listening on ${port}`));
}
