import express from 'express';
import { playerController } from './player.controller';
import z from 'zod';
import { schemaId, validateBody, validateParam, validateQuery } from '../utils/validator';

export const playerRouter = express.Router();

const schemaQuery = z.object({
    lastName: z.string().optional(),
    tour: z.string().optional(),
    country: z.string().optional(),
});

const schemaBody = z.object({
    firstName: z.string(),
    lastName: z.string(),
    tour: z.string().regex(/^wta|atp$/i),
    country: z.string(),
});

playerRouter.get('/', validateQuery(schemaQuery), playerController.players.bind(playerController));

playerRouter.post('/', express.json(), validateBody(schemaBody), playerController.createPlayer);

playerRouter.get('/:id', validateParam(schemaId), playerController.player);
playerRouter.delete('/:id', validateParam(schemaId), playerController.delete);

