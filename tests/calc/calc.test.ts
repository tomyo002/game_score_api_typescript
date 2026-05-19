import supertest from 'supertest';
import { describe, test, expect } from '@jest/globals';
import { app } from '../../src/app';
        
describe('Test /api/calc', () => {
    test('GET /api/calc/version', async () => {
        const response = await supertest(app).get('/api/calc/version');
        expect(response.body).toStrictEqual({ version: "1.0.0" });
        expect(response.statusCode).toBe(200);
    });
    test('GET /api/calc/add/5/3', async () => {
        const response = await supertest(app).get('/api/calc/add/5/3');
        expect(response.body).toStrictEqual({ result: 8 });
        expect(response.statusCode).toBe(200);
    })
});
