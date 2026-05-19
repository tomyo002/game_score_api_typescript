import { calcController } from "./calc.controller";
import express from 'express';
import * as z from "zod";

export const calcRouter = express.Router();

const shemaParam = z.object({
    value1: z.string().regex(/[0-9]+/),
    value2: z.string().regex(/[0-9]+/),
});



calcRouter.get('/version', calcController.version)

calcRouter.get('/add/:value1/:value2',(req, res, next) => {
    const validation = shemaParam.safeParse(req.params)
    if (validation.success) {
        next();
    }else {
        res.status(400).send();
    }
}, calcController.add)