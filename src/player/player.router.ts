import express from 'express';
import { playerController } from './player.controller';

export const playerRouter = express.Router();

playerRouter.get('/', playerController.players);

