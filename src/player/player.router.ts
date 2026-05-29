import express from 'express';
import { playerController } from './player.controller';
import z from 'zod';
import { validateQuery } from '../utils/validator';

export const playerRouter = express.Router();

const schemaQuery = z.object({
    lastName: z.string().optional(),
    tour: z.string().optional(),
    country: z.string().optional(),
});

playerRouter.get('/', validateQuery(schemaQuery), playerController.players.bind(playerController));

playerRouter.post('/', express.json(), playerController.createPlayer);

