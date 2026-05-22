// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Collection } from "mongodb";
import { mongodb } from "../services/mongodb";
import { Message } from "./message";
        
export const messageCollection = mongodb.collection<Message>('message');

class MessageRepository {
    public async findAll(): Promise<Message[]> {
        return await messageCollection.find({}).toArray();
    }

    public async clear(): Promise<void> {
        await messageCollection.deleteMany({});
    }

    public async insert(...messages: Message[]): Promise<void> {
        await messageCollection.insertMany(messages);
    }
}

export const messageRepository = new MessageRepository();