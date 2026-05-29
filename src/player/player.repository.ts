import { ObjectId } from "mongodb";
import { Player } from "./player";
import { faker } from '@faker-js/faker';
import { Repository } from "../base/repository";



class PlayerRepository extends Repository<Player>{

    public constructor() {
        super('player');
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

}

export const playerRepository = new PlayerRepository();