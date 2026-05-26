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

    test(" create entity", async()=>{
        await playerRepository.clear();
        const message = await playerRepository.createEntity({message:"lolly"});
        const response = await supertest(app).get(`/api/message/${message._id}`);
        expect(response.statusCode).toBe(404);


        expect(true).toEqual(Object.keys(message).includes("message"));
        expect(true).toEqual(Object.keys(message).includes("_id"));

        const message2 = await playerRepository.createEntity({message:"pop"}, true);
        const response2 = await supertest(app).get(`/api/message/${message2._id}`);
        expect(response2.statusCode).toBe(200);

    });

    test("populate", async()=>{
        await playerRepository.clear();
        await playerRepository.populate(9);
        const response = await supertest(app).get("/api/message");
        expect(response.body.length).toEqual(9);

    });
    
});
