import supertest from "supertest";
import { app } from "../../src/app";
import { Message } from "../../src/message/message";
import { mongoClient } from '../../src/services/mongodb';
import { test, expect, describe, afterAll } from "@jest/globals";
import { messageRepository } from "../../src/message/message.repository";


describe("Test /api/message", () => {
    afterAll(async () => {
        await mongoClient.close();
    })

    test("GET /api/message/", async () => {
        const documents: Message[] = [
            { message: "hello" },
            { message: "world" },
        ];
        await messageRepository.clear();
        await messageRepository.insert(...documents);

        const response = await supertest(app).get("/api/message");

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toEqual(2);
        expect(response.body[0]._id).toEqual(documents[0]._id?.toString());
        expect(response.body[1]._id).toEqual(documents[1]._id?.toString());    })

    test("GET /api/message?text=lorem", async () => {
        const documents: Message[] = [
            { message: "hello" },
            { message: "loremByTeam" },
        ];
        await messageRepository.clear();
        await messageRepository.insert(...documents);

        const response = await supertest(app).get("/api/message?text=lorem");
        expect(response.statusCode).toBe(200);
        expect(response.body.length).toEqual(1);
        expect(response.body[0]._id).toEqual(documents[1]._id?.toString());
    });

    test("POST /api/message", async () => {
        await messageRepository.clear();

        let response = await supertest(app).post("/api/message").send({ message: "loremByTeam" });
        expect(response.statusCode).toBe(201);

        response = await supertest(app).get("/api/message");
        expect(response.statusCode).toBe(200);
        expect(response.body.length).toEqual(1);
        expect(response.body[0].message).toEqual("loremByTeam");
    });
    test ("error post message", async()=>{
        await messageRepository.clear();
        const response = await supertest(app).post("/api/message").send({pop: 25});
        expect (response.statusCode).toBe(400);
    });

    test("GET /api/message/{id}", async() => {
        await messageRepository.clear();
        const message: Message[] = await messageRepository.insert({ message: "oooh" },{ message: "loremByTeam" },{ message: "trash" });

        const response = await supertest(app).get(`/api/message/${message[0]._id}`);
        expect(response.statusCode).toBe(200);
        expect(response.body._id).toEqual(message[0]._id?.toString());
        expect(response.body.message).toEqual(message[0].message);
    });

    test("error get message by id", async() => {
        await messageRepository.clear();
        await messageRepository.insert({ message: "oooh" },{ message: "loremByTeam" },{ message: "trash" });

        const response = await supertest(app).get(`/api/message/000000000000000000000000`);
        expect(response.statusCode).toBe(404);
    });

    test("DELETE /api/message/{id}", async() => {
        await messageRepository.clear();
         const message: Message[] = await messageRepository.insert({ message: "oooh" },{ message: "loremByTeam" },{ message: "trash" });

        const response = await supertest(app).delete(`/api/message/${message[0]._id}`);
        expect(response.statusCode).toBe(204);

        const response2 = await supertest(app).get(`/api/message/${message[0]._id}`);
        expect(response2.statusCode).toBe(404);

    });

    test("error delete message", async() => {
        await messageRepository.clear();
        await messageRepository.insert({ message: "oooh" },{ message: "loremByTeam" },{ message: "trash" });

        const response = await supertest(app).delete(`/api/message/000000000000000000000000`);
        expect(response.statusCode).toBe(404);
    });

    test(" create entity", async()=>{
        await messageRepository.clear();
        const message = await messageRepository.createEntity({message:"lolly"});
        const response = await supertest(app).get(`/api/message/${message._id}`);
        expect(response.statusCode).toBe(404);


        expect(true).toEqual(Object.keys(message).includes("message"));
        expect(true).toEqual(Object.keys(message).includes("_id"));

        const message2 = await messageRepository.createEntity({message:"pop"}, true);
        const response2 = await supertest(app).get(`/api/message/${message2._id}`);
        expect(response2.statusCode).toBe(200);

    });

    test("populate", async()=>{
        await messageRepository.clear();
        await messageRepository.populate(9);
        const response = await supertest(app).get("/api/message");
        expect(response.body.length).toEqual(9);

    })
});
