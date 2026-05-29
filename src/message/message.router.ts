import express from 'express';
import { messageController } from './message.controller';
import z from 'zod';
import { schemaId, validateBody, validateParam, validateQuery } from '../utils/validator';

export const messageRouter = express.Router();

const schemaQuery = z.object({
    text: z.string().optional(),
});

const schemaBody = z.object({
    message: z.string(),
});

messageRouter.get('/', validateQuery(schemaQuery), messageController.readAll.bind(messageController));

messageRouter.post('/', express.json(), validateBody(schemaBody), messageController.create.bind(messageController));

messageRouter.get('/:id', validateParam(schemaId), messageController.read.bind(messageController));

messageRouter.delete('/:id', validateParam(schemaId), messageController.delete.bind(messageController));
