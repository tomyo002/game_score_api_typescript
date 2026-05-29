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
        const player = await playerRepository.createEntity({firstName:"lolly"});
        const response = await supertest(app).get(`/api/player`);
        expect(response.statusCode).toBe(200);
        expect(response.body.length).toEqual(0);


        expect(true).toEqual(Object.keys(player).includes("firstName"));
        expect(true).toEqual(Object.keys(player).includes("lastName"));
        expect(true).toEqual(Object.keys(player).includes("tour"));
        expect(true).toEqual(Object.keys(player).includes("country"));
        expect(true).toEqual(Object.keys(player).includes("_id"));

        await playerRepository.createEntity({firstName:"pop"}, true);
        const response2 = await supertest(app).get(`/api/player`);
        expect(response2.statusCode).toBe(200);
        expect(response2.body.length).toEqual(1);

    });

    test("populate", async()=>{
        await playerRepository.clear();
        await playerRepository.populate(9);
        const response = await supertest(app).get("/api/player");
        expect(response.body.length).toEqual(9);

    });
    
    test("get filter api/player", async() => {
        const players: Player[] = [
            {
                firstName: "Toby", 
                lastName: "Fox",  
                tour: 'ATP',        
                country: "Undertale",
            },
            {
                firstName: "Team", 
                lastName: "Cherry",  
                tour: 'WTA',        
                country: "Hollow_knight",
            }
        ]


        await playerRepository.clear();
        await playerRepository.insert(...players);

        const response = await supertest(app).get('/api/player?lastName=fox');

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toEqual(1);
        expect(response.body[0]._id).toEqual(players[0]._id?.toHexString());

        const response2 = await supertest(app).get('/api/player?tour=wta&country=Hollow_knight');

        expect(response2.statusCode).toBe(200);
        expect(response2.body.length).toEqual(1);
        expect(response2.body[0]._id).toEqual(players[1]._id?.toHexString());

        const response3 = await supertest(app).get('/api/player?tour=vdc');
        expect(response3.statusCode).toBe(400);
    });
    test("POST /api/player", async () => {
        await playerRepository.clear();

        let response = await supertest(app).post("/api/player").send({ lastName: "lolly", firstName:"pop", country:"chupachups",tour:"ATP"});
        expect(response.statusCode).toBe(201);

        response = await supertest(app).get("/api/player");
        expect(response.statusCode).toBe(200);
        expect(response.body.length).toEqual(1);
        expect(response.body[0].lastName).toEqual("lolly");
    });
    test ("error post player", async()=>{
        await playerRepository.clear();
        const response = await supertest(app).post("/api/player").send({ lastName: "lolly", firstName:"pop", country:"chupachups",tour:"Haribo"});
        expect (response.statusCode).toBe(400);

        const response2 = await supertest(app).post("/api/player").send({firstName:"pop", country:"chupachups",tour:"ATP"});
        expect (response2.statusCode).toBe(400);
    });
    test("GET /api/player/{id}", async() => {
        await playerRepository.clear();
        const players: Player[] = [
            {
                firstName: "Toby", 
                lastName: "Fox",  
                tour: 'ATP',        
                country: "Undertale",
            },
            {
                firstName: "Team", 
                lastName: "Cherry",  
                tour: 'WTA',        
                country: "Hollow_knight",
            }
        ];
        await playerRepository.insert(...players);

        const response = await supertest(app).get(`/api/player/${players[0]._id}`);
        expect(response.statusCode).toBe(200);
        expect(response.body._id).toEqual(players[0]._id?.toString());
        expect(response.body.lastName).toEqual(players[0].lastName);
    });
    test("error get message by id", async() => {
        await playerRepository.clear();
        const players: Player[] = [
            {
                firstName: "Toby", 
                lastName: "Fox",  
                tour: 'ATP',        
                country: "Undertale",
            },
            {
                firstName: "Team", 
                lastName: "Cherry",  
                tour: 'WTA',        
                country: "Hollow_knight",
            }
        ];
        await playerRepository.insert(...players);

        const response = await supertest(app).get(`/api/player/000000000000000000000000`);
        expect(response.statusCode).toBe(404);
    });
    test("DELETE /api/player/{id}", async() => {
        await playerRepository.clear();
        const players: Player[] = [
            {
                firstName: "Toby", 
                lastName: "Fox",  
                tour: 'ATP',        
                country: "Undertale",
            },
            {
                firstName: "Team", 
                lastName: "Cherry",  
                tour: 'WTA',        
                country: "Hollow_knight",
            }
        ];
        await playerRepository.insert(...players);

        const response = await supertest(app).delete(`/api/player/${players[0]._id}`);
        expect(response.statusCode).toBe(204);

        const response2 = await supertest(app).get(`/api/player/${players[0]._id}`);
        expect(response2.statusCode).toBe(404);

    }); 
    test("error delete player", async() => {
        await playerRepository.clear();
        const players: Player[] = [
            {
                firstName: "Toby", 
                lastName: "Fox",  
                tour: 'ATP',        
                country: "Undertale",
            },
            {
                firstName: "Team", 
                lastName: "Cherry",  
                tour: 'WTA',        
                country: "Hollow_knight",
            }
        ];
        await playerRepository.insert(...players);

        const response = await supertest(app).delete(`/api/player/000000000000000000000000`);
        expect(response.statusCode).toBe(404);
    });   

});
