import supertest from "supertest";
import { app } from "../../src/app";
import { Message } from "../../src/message/message";
import { mongoClient } from '../../src/services/mongodb';
import { test, expect, describe, afterAll } from "@jest/globals";
import { messageCollection } from '../../src/message/message.repository';

describe("Test /api/message", () => {
    afterAll(async () => {
        await mongoClient.close();
    })

    test("GET /api/message/", async () => {
        const documents: Message[] = [
            { message: "hello" },
            { message: "world" },
        ];
        
        await messageCollection.deleteMany({});
        await messageCollection.insertMany(documents);

        const response = await supertest(app).get("/api/message");

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toEqual(2);
        expect(response.body[0]._id).toEqual(documents[0]._id?.toString());
        expect(response.body[1]._id).toEqual(documents[1]._id?.toString());    })
});