import { Request, Response } from "express";
import { Filter } from "mongodb";
import { Message } from "./message";
import { Controller } from "../base/controller";
import { messageRepository } from "./message.repository";


class MessageController extends Controller<Message> {

    public constructor () {
        super(messageRepository);
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    public createFilter(req: Request, res: Response): Filter<Message> {
        if(!req.query.text) {
            return {}
        }
        return {message: {$regex: req.query.text as string, $options: 'i'} }
    }
}

export const messageController = new MessageController();