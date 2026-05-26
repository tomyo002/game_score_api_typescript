// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Collection, ObjectId, WithId } from "mongodb";
import { Filter } from "mongodb";
import { mongodb } from "../services/mongodb";
import { Message } from "./message";
import { faker } from '@faker-js/faker';
        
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

    public async createEntity(partialData?: Partial<Message>, persist?: boolean): Promise<Message> {
        const message = {... partialData};
        if (!message.message) {
            message.message = faker.lorem.word()
        }

        message._id = new ObjectId();
        
        if (persist) {
            await this.insert(message as Message);
        }

        return message as Message;
    }

    public async populate(count: number) : Promise<void> {
        await this.clear();
        for(let i= 0; i< count;i++){
            await this.createEntity({},true);
        }
    }

}

export const messageRepository = new MessageRepository();