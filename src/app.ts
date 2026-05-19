import express, { Request, Response, NextFunction } from 'express';
        
export const app = express();

app.get("/api/calc/version", (req: Request, res: Response) => {


    res.json({});


})