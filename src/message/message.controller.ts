import { Request, Response } from "express";
import { Filter } from "mongodb";
import { Message } from "./message";
import { messageRepository } from "./message.repository";


class MessageController {
    public createFilter(req: Request): Filter<Message> {
        if(!req.query.text) {
            return {}
        }
        return {message: {$regex: req.query.text as string, $options: 'i'} }
    }


    public async messages(req: Request, res: Response): Promise<void> {
        res.json(await messageRepository.findAll(this.createFilter(req)));
    }

    public async createMessage(req: Request, res: Response): Promise<void> {
        res.status(201).json(await messageRepository.insert(req.body));
    }
}

export const messageController = new MessageController();