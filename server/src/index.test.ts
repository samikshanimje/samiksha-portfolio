import { afterEach, describe, expect, it } from 'vitest';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { createApp } from './index.js';

const servers: Server[] = [];

async function request(path: string, init: RequestInit = {}, environment: NodeJS.ProcessEnv = {}) {
  const server = createApp(environment).listen(0, '127.0.0.1');
  servers.push(server);
  await new Promise<void>(resolve => server.once('listening', resolve));
  const address = server.address() as AddressInfo;
  return fetch(`http://127.0.0.1:${address.port}${path}`, init);
}

afterEach(async () => {
  for (const server of servers.splice(0)) {
    await new Promise<void>((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    });
  }
});

describe('portfolio contact API', () => {
  const origin = 'https://portfolio.example';
  const environment = { ALLOWED_ORIGINS: `${origin}/` };

  it('allows its configured origin and exposes a health response', async () => {
    const response = await request('/api/health', { headers: { Origin: origin } }, environment);
    expect(response.status).toBe(200);
    expect(response.headers.get('access-control-allow-origin')).toBe(origin);
    expect(response.headers.get('cross-origin-resource-policy')).toBe('cross-origin');
    await expect(response.json()).resolves.toEqual({ status: 'ok' });
  });

  it('rejects malformed contact details before any delivery attempt', async () => {
    const response = await request('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'S', email: 'not-an-email', message: 'short' }),
    }, environment);
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({ error: 'Please check the form details and try again.' });
  });

  it('reports an unconfigured delivery service without pretending the message was sent', async () => {
    const response = await request('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Samiksha', email: 'sam@example.com', message: 'I would like to connect.' }),
    }, environment);
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({ code: 'delivery_unconfigured' });
  });
});
