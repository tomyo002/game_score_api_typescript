import { Collection, Filter, ObjectId, OptionalUnlessRequiredId, WithId } from "mongodb";
import { mongodb } from "../services/mongodb";
import { BaseEntity } from "./entity";

export abstract class Repository<Entity extends BaseEntity> {
    protected collection: Collection<Entity>

    public constructor(collectionName: string) {
        this.collection = mongodb.collection<Entity>(collectionName);
    }

    public abstract createEntity(partialEntity?: Partial<Entity>, persist?: boolean): Promise<Entity>;
    
    public async clear(): Promise<void> {
        await this.collection.deleteMany({});
    }

    public async findAll(filter?: Filter<Entity>): Promise<WithId<Entity>[]> {
        return await this.collection.find({...filter} as Filter<Entity>).toArray();
    }

    public async insert(...documents: Entity[]): Promise<Entity[]> {
        await this.collection.insertMany(documents as OptionalUnlessRequiredId<Entity>[]);
        return documents;
    }

    public async findOne(id: ObjectId): Promise<WithId<Entity> | null> {
        return await this.collection.findOne({_id: id} as Filter<Entity>);
    }

    public async deleteOne(id: ObjectId): Promise<boolean> {
        const resultDelete = await this.collection.deleteOne({_id: id} as Filter<Entity>);
        return resultDelete.deletedCount === 1;
    }

    public async populate(count: number) : Promise<void> {
        await this.clear();
        for(let i= 0; i< count;i++){
            await this.createEntity({},true);
        }
    }
}