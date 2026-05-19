import { Request, Response } from "express";
import { messageRepository } from "./message.repository";


class MessageController {
    public async messages(req: Request, res: Response): Promise<void> {
        res.json(await messageRepository.findAll());
    }
}

export const messageController = new MessageController();