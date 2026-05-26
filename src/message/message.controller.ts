import { Request, Response } from "express";
import { Filter, ObjectId } from "mongodb";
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

    public async message(req: Request, res: Response): Promise<void> {
        const message = await messageRepository.findOne(new ObjectId(req.params.id as string));
        if (message) {
            res.json(message);
        } else {
            res.sendStatus(404).json({
                message: "Message non trouvé.",
                status: "error",
            });
        }
    }

    public async delete(req: Request, res: Response): Promise<void> {
        const result = await messageRepository.deleteOne(new ObjectId(req.params.id as string));
        
        if (result) {
            res.sendStatus(204);
        } else {
            res.sendStatus(404).json({
                message: "Message non trouvé.",
                status: "error",
            });
        }
    }
}

export const messageController = new MessageController();