import express, {Request, Response} from 'express';
import { calcRouter } from './calc/calc.router';
        
export const app = express();

app.get('/api/calc/add/5/3', (req: Request, res: Response) => {

    res.json({});

})


app.use('/api/calc/', calcRouter)
