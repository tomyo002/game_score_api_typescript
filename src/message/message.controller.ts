import { Request, Response } from "express";
import { messageCollection } from "./message.repository";

class MessageController {
    public async messages(req: Request, res: Response): Promise<void> {
        res.json(await messageCollection.find({}).toArray());
    }
}

export const messageController = new MessageController();