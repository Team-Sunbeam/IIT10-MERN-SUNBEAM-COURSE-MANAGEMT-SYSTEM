import request from 'supertest';
import { expect, test } from 'vitest';
import { app } from '../src/app.js';

test('GET /test returns the success message', async () => {
  const res = await request(app).get('/test');
  expect(res.status).toBe(200);
  expect(res.body.message).toBe('Server started successfully');
});

test('an unknown route returns 404 in the standard format', async () => {
  const res = await request(app).get('/unknown');
  expect(res.status).toBe(404);
  expect(res.body.success).toBe(false);
});