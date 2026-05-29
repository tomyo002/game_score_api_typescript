import { Request, Response } from "express";
import { Player } from "./player";
import { Filter } from "mongodb";
import { Controller } from "../base/controller";
import { playerRepository } from "./player.repository";

class PlayerController extends Controller<Player> {

    public constructor () {
            super(playerRepository);
        }

    public createFilter(req: Request, res: Response): Filter<Player> {
        const filter: Filter<Player> = {};
        Object.entries(req.query).forEach(([key,value])=>{
            const regex = new RegExp(`${value}`,'i')
            if(key != 'tour') {
                filter[`${key}`]= {$regex:regex};
            }
           
        });
        if (req.query.tour) {
            if (req.query.tour.toString().toUpperCase() === 'ATP' || req.query.tour.toString().toUpperCase() === 'WTA') {
                filter.tour = {$regex: req.query.tour as string, $options: 'i'};
            } else {
                res.sendStatus(400).json({
                    message: "Tour invalide. ",
                    status: "error",});
            }
        }

        return filter;
    }

}

export const playerController = new PlayerController(); 