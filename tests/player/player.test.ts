import supertest from "supertest";
import { app } from "../../src/app";
import { Player } from "../../src/player/player";
import { mongoClient } from '../../src/services/mongodb';
import { test, expect, describe, afterAll } from "@jest/globals";
import { playerRepository } from "../../src/player/player.repository";


describe("Test /api/player", () => {
    afterAll(async () => {
        await mongoClient.close();
    })

    test('GET /api/player', async () => {
        await playerRepository.clear()
        const listId: Player[] = await playerRepository.insert({
            firstName: "Toby", 
            lastName: "Fox",  
            tour: 'ATP',        
            country: "Undertale",   
        });
        const response = await supertest(app).get('/api/player');

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toEqual(1);
        expect(response.body[0].firstName).toEqual("Toby");
        expect(response.body[0].lastName).toEqual("Fox");
        expect(response.body[0].tour).toEqual("ATP");
        expect(response.body[0].country).toEqual("Undertale");
        expect(response.body[0]._id).toEqual(listId[0]._id?.toHexString());
    });

    
});
