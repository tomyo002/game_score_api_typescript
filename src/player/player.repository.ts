import { mongodb } from "../services/mongodb";
import { Player } from "./player";

const playerCollection = mongodb.collection<Player>('player');

class PlayerRepository{

    public async findAll(): Promise<Player[]> {
            return await playerCollection.find({}).toArray();
        }
    
        public async clear(): Promise<void> {
            await playerCollection.deleteMany({});
        }
    
        public async insert(...players: Player[]): Promise<Player[]> {
            await playerCollection.insertMany(players);
            return players;
    }

}

export const playerRepository = new PlayerRepository();