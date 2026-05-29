import { ObjectId } from "mongodb";
import { Message } from "./message";
import { faker } from '@faker-js/faker';
import { Repository } from "../base/repository";
        

class MessageRepository extends Repository<Message> {

    public constructor() {
        super("message");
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

}

export const messageRepository = new MessageRepository();