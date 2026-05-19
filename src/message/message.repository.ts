import { Collection } from "mongodb";
import { mongodb } from "../services/mongodb";
import { Message } from "./message";
        
export const messageCollection = mongodb.collection<Message>('message');