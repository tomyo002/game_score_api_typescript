import { Request, Response } from "express";
import { messageCollection } from "./message.repository";
import { Filter } from "mongodb";
import { Message } from "./message";


class MessageController {
    public async messages(req: Request, res: Response): Promise<void> {
        let filter: Filter<Message> = {}
        if(req.query.text)
        {
            filter = {
                message: {$regex: req.query.text, $options: 'i'}
            };
        }

        res.json(await messageCollection.find(filter).toArray());
    }
}

export const messageController = new MessageController();