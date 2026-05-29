import { Filter, ObjectId, WithId } from "mongodb";
import { mongodb } from "../services/mongodb";
import { Player } from "./player";
import { faker } from '@faker-js/faker';

const playerCollection = mongodb.collection<Player>('player');

class PlayerRepository{

    public async findAll(filter: Filter<Player>): Promise<Player[]> {
            return await playerCollection.find({...filter}).toArray();
        }
    
        public async clear(): Promise<void> {
            await playerCollection.deleteMany({});
        }
    
        public async insert(...players: Player[]): Promise<Player[]> {
            await playerCollection.insertMany(players);
            return players;
    }

    public async createEntity(partialData?: Partial<Player>, persist?: boolean): Promise<Player> {
        const player = {... partialData};
        if (!player.firstName) {
            player.firstName = faker.person.firstName('male');
        }
        if (!player.lastName) {
            player.lastName = faker.person.lastName('male');
        }
        if (!player.tour) {
            player.tour = "ATP";
        }
        if (!player.country) {
            player.country = faker.location.country();
        }

        player._id = new ObjectId();
        
        if (persist) {
            await this.insert(player as Player);
        }

        return player as Player;
    }

    public async populate(count: number) : Promise<void> {
        await this.clear();
        for(let i= 0; i< count;i++){
            await this.createEntity({},true);
        }
    }

    public async findOne(id: ObjectId): Promise<WithId<Player> | null> {
        return await playerCollection.findOne({_id: id});
    }
    public async deleteOne(id: ObjectId): Promise<boolean> {
        const resultDelete = await playerCollection.deleteOne({_id: id});
        return resultDelete.deletedCount === 1;
    }


}

export const playerRepository = new PlayerRepository();