import express, {Request, Response, NextFunction} from 'express';
import { calcRouter } from './calc/calc.router';
        
export const app = express();

app.use('/api/calc/', calcRouter);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((error: Error, req: Request, res: Response, next: NextFunction)=>{
    res.status(400).send();
})
