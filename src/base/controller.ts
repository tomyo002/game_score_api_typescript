import {Request, Response} from 'express';
import { Filter, ObjectId } from "mongodb";
import { BaseEntity } from "./entity";
import { Repository } from "./repository";

export abstract class Controller<Entity extends BaseEntity> {
    protected repository: Repository<Entity>;

    public constructor(repo: Repository<Entity>) {
        this.repository = repo;
    }

    public abstract createFilter(req: Request, res: Response): Filter<Entity>;
    
    public async readAll(req: Request, res: Response): Promise<void> {
        res.json(await this.repository.findAll(this.createFilter(req, res)));
    }

    public async create(req: Request, res: Response): Promise<void> {
        res.status(201).json(await this.repository.insert(req.body));
    }

    public async read(req: Request, res: Response): Promise<void> {
        const document = await this.repository.findOne(new ObjectId(req.params.id as string));
        if (document) {
            res.json(document);
        } else {
            res.sendStatus(404).json({
                message: "document non trouvé.",
                status: "error",
            });
        }
    }

    public async delete(req: Request, res: Response): Promise<void> {
        const result = await this.repository.deleteOne(new ObjectId(req.params.id as string));
        
        if (result) {
            res.sendStatus(204);
        } else {
            res.sendStatus(404).json({
                message: "document non trouvé.",
                status: "error",
            });
        }
    }

}