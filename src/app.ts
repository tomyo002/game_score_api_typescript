import express, {Request, Response, NextFunction} from 'express';
import { calcRouter } from './calc/calc.router';
import { messageRouter } from './message/message.router';
        
export const app = express();

app.use('/api/calc/', calcRouter);

app.use('/api/message/', messageRouter);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((error: Error, req: Request, res: Response, next: NextFunction)=>{
    res.sendStatus(400).json({status: 400, message: error.message});
})
