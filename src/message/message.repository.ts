// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Collection } from "mongodb";
import { Filter } from "mongodb";
import { mongodb } from "../services/mongodb";
import { Message } from "./message";
        
const messageCollection = mongodb.collection<Message>('message');

class MessageRepository {
    public async findAll(filter?: Filter<Message>): Promise<Message[]> {
        return await messageCollection.find({...filter}).toArray();
    }

    public async clear(): Promise<void> {
        await messageCollection.deleteMany({});
    }

    public async insert(...messages: Message[]): Promise<Message[]> {
        await messageCollection.insertMany(messages);
        return messages;
    }
}

export const messageRepository = new MessageRepository();