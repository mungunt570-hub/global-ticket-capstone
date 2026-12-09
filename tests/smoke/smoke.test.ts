import { beforeAll, describe, it, expect } from 'vitest';

const BASE_URL = process.env.TEST_BASE_URL ?? '';

async function get(path: string) {
  const response = await fetch(`${BASE_URL}${path}`, { method: 'GET' });
  return { res: response, text: await response.text(), type: response.headers.get('content-type') ?? '' };
}

describe('production smoke (read-only)', () => {
  beforeAll(() => {
    if (!/^https:\/\//.test(BASE_URL) || /localhost|127\.0\.0\.1/.test(BASE_URL)) {
      throw new Error('Set TEST_BASE_URL to the deployed HTTPS URL (never localhost).');
    }
  });

  it('GET /api/health returns 200', async () => {
    expect((await get('/api/health')).res.status).toBe(200);
  });

  it.each(['/api/events', '/api/config'])('GET %s returns JSON', async (path) => {
    const { res, type } = await get(path);
    expect(res.status).toBe(200);
    expect(type).toContain('application/json');
  });

  it('GET / returns the React root', async () => {
    const { res, text, type } = await get('/');
    expect(res.status).toBe(200);
    expect(type).toContain('text/html');
    expect(text).toContain('id="root"');
  });

  it('GET /styles.css returns CSS', async () => {
    const { res, type } = await get('/styles.css');
    expect(res.status).toBe(200);
    expect(type).toContain('text/css');
  });

  it('GET /assets/app.js returns JavaScript', async () => {
    const { res, type } = await get('/assets/app.js');
    expect(res.status).toBe(200);
    expect(type).toMatch(/javascript/);
  });
});