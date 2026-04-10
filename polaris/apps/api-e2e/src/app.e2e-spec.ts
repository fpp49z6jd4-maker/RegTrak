// @polaris/generated — edit with caution
import request from 'supertest';

import { TEST_BASE_URL } from './support/global-setup';

describe('API (e2e)', () => {
  describe('GET /api', () => {
    it('should return a welcome message', async () => {
      const response = await request(TEST_BASE_URL).get('/api').expect(200);

      expect(response.body).toMatchObject({ message: 'Welcome to Polaris API' });
    });
  });

  describe('GET /api/health', () => {
    it('should return healthy status', async () => {
      const response = await request(TEST_BASE_URL).get('/api/health').expect(200);

      expect(response.body).toHaveProperty('status', 'ok');
    });
  });

  describe('GET /api/unknown-route', () => {
    it('should return 404 for unknown routes', async () => {
      await request(TEST_BASE_URL).get('/api/unknown-route').expect(404);
    });
  });
});
