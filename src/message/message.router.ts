import express from 'express';
import { messageController } from './message.controller';
import z from 'zod';
import { validateQuery } from '../utils/validator';

export const messageRouter = express.Router();

const schemaQuery = z.object({
    text: z.string().optional()
})

messageRouter.get('/', validateQuery(schemaQuery), messageController.messages.bind(messageController));

messageRouter.post('/', express.json(), messageController.createMessage);
