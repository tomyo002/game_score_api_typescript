import { calcController } from "./calc.controller";
import express from 'express';
import * as z from "zod";
import { validateParam } from "../utils/validator";

export const calcRouter = express.Router();

const shemaParam = z.object({
    value1: z.string().regex(/[0-9]+/),
    value2: z.string().regex(/[0-9]+/),
});



calcRouter.get('/version', calcController.version)

calcRouter.get('/add/:value1/:value2', validateParam(shemaParam), calcController.add)