import { calcController } from "./calc.controller";
import express from 'express';


export const calcRouter = express.Router();





calcRouter.get('/version', calcController.version)

calcRouter.get('/add/:value1/:value2', calcController.add)