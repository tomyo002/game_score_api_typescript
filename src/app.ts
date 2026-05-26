import express, {Request, Response, NextFunction} from 'express';
import { calcRouter } from './calc/calc.router';
import { messageRouter } from './message/message.router';
import { playerRouter } from './player/player.router';
        
export const app = express();

app.use('/api/calc/', calcRouter);

app.use('/api/message/', messageRouter);

app.use('/api/player/',playerRouter);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((error: Error, req: Request, res: Response, next: NextFunction)=>{
    res.sendStatus(400).json({message: error.message});
})
