import { Request, Response } from "express";
import { playerRepository } from "./player.repository";

class PlayerController{
    public async players(req: Request, res: Response): Promise<void> {
            res.json(await playerRepository.findAll());
        }
}

export const playerController = new PlayerController(); 