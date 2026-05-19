import { Request, Response } from "express";

class CalcController {


    public version(req: Request, res: Response): void {


        res.json({version: "1.0.0"})


    }

    public add(req: Request, res: Response): void {
        res.json( { result: Number(req.params.value1)  + Number(req.params.value2)} )
    }
}





export const calcController = new CalcController();