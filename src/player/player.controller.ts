import { Request, Response } from "express";
import { playerRepository } from "./player.repository";
import { Player } from "./player";
import { Filter, ObjectId } from "mongodb";

class PlayerController{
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


    public async players(req: Request, res: Response): Promise<void> {
        res.json(await playerRepository.findAll(this.createFilter(req,res)));
    }

    public async createPlayer(req: Request, res: Response): Promise<void> {
        res.status(201).json(await playerRepository.insert(req.body));
    }

    public async player(req: Request, res: Response): Promise<void> {
        const player =await playerRepository.findOne(new ObjectId(req.params.id as string));
        if(player){
            res.json(player);
        }
        else{
            res.sendStatus(404).json({
                 message: "Joueur non trouvé.",
                status: "error",
            });
        }
            
    }
    public async delete(req: Request, res: Response): Promise<void> {
        const result = await playerRepository.deleteOne(new ObjectId(req.params.id as string));
                
        if (result) {
            res.sendStatus(204);
        } else {
            res.sendStatus(404).json({
                message: "Joueur non trouvé.",
                status: "error",
            });
        };
    }
}

export const playerController = new PlayerController(); 