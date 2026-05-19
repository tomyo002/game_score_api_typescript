import { Request, Response } from "express";

class CalcController {


    public version(req: Request, res: Response): void {


        res.json()


    }


}





export const calcController = new CalcController();