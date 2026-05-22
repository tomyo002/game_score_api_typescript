import express from 'express';
import { messageController } from './message.controller';
import z from 'zod';
import { validateBody, validateQuery } from '../utils/validator';

export const messageRouter = express.Router();

const schemaQuery = z.object({
    text: z.string().optional(),
});

const schemaBody = z.object({
    message: z.string(),
});

messageRouter.get('/', validateQuery(schemaQuery), messageController.messages.bind(messageController));

messageRouter.post('/', express.json(), validateBody(schemaBody), messageController.createMessage);

messageRouter.get('/:id', messageController.message);
