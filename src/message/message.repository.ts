// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Collection, ObjectId, WithId } from "mongodb";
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

    public async findOne(id: ObjectId): Promise<WithId<Message> | null> {
        return await messageCollection.findOne({_id: id});
    }

    public async deleteOne(id: ObjectId): Promise<boolean> {
        const resultDelete = await messageCollection.deleteOne({_id: id});
        return resultDelete.deletedCount === 1;
    }

    public createEntity(partialData?: Partial<Message>, persist?: boolean): Message {
        return {
            message: ""
        }
    }

}

export const messageRepository = new MessageRepository();