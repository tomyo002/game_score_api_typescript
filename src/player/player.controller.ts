import { Request, Response } from "express";
import { playerRepository } from "./player.repository";
import { Player } from "./player";
import { Filter } from "mongodb";

class PlayerController{
    public async players(req: Request, res: Response): Promise<void> {
        const filter: Filter<Player> = {};
        if (req.query.lastName) {
            filter.lastName = {$regex: req.query.lastName as string, $options: 'i'};
        }
        if (req.query.tour) {
            if (req.query.tour.toString().toUpperCase() === 'ATP' || req.query.tour.toString().toUpperCase() === 'WTA') {
                filter.tour = {$regex: req.query.tour as string, $options: 'i'};
            } else {
                res.sendStatus(400).json({
                    message: "Tour invalide. ",
                    status: "error",});
            }
        }
        if (req.query.country) {
            filter.country = {$regex: req.query.country as string, $options: 'i'};
        }

        res.json(await playerRepository.findAll(filter));
    }
}

export const playerController = new PlayerController(); 