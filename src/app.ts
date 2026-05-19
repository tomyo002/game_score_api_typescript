import express from 'express';
import { calcRouter } from './calc/calc.router';
        
export const app = express();

app.use('/api/calc/', calcRouter)
