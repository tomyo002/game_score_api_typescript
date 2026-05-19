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
    });

    test.each([{value1: 1, value2: 3, result: 4}, 
                {value1: 4, value2: 0, result: 4}, 
                {value1: 0, value2: 12, result: 12},
                {value1: 0, value2: 0, result: 0}, 
                {value1: 10, value2: 10, result: 20}])('GET /api/calc/add/x/y', async({value1, value2, result}) => {
                    const response = await supertest(app).get(`/api/calc/add/${value1}/${value2}`);
                    expect(response.body).toStrictEqual({ result: result });
                });

    test('GET /api/calc/add/lolly/pop', async () => {
        const response = await supertest(app).get('/api/calc/add/lolly/pop');
        expect(response.statusCode).toBe(400);
    });
});

