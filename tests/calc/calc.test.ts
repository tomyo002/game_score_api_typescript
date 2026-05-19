import supertest from 'supertest';
import { describe, test, expect } from '@jest/globals';
import { app } from '../../src/app';
        
describe('Test /api/calc', () => {
    test('GET /api/calc/version', async () => {
        const response = await supertest(app).get('/api/calc/version');
        expect(response.body).toStrictEqual({ version: "1.0.0" });
        expect(response.statusCode).toBe(200);
    });
});
