import { RequestHandler } from 'express';
import { z } from 'zod';

export const schemaId = z.object({
    id: z.string().regex(/[0-9a-fA-F]{24}/)
})

export function validateParam<T>(schema: z.Schema<T>): RequestHandler {
    return (req, res, next) => {
    const validation = schema.safeParse(req.params);
    if (validation.success) {
        next();
    }else {
        throw Error('Unexpected type');
    }
}

}

export function validateQuery<T>(schema: z.Schema<T>): RequestHandler {
    return (req, res, next) => {
    const validation = schema.safeParse(req.query);
    if (validation.success) {
        next();
    }else {
        throw Error('Unexpected type');
    }
}

}

export function validateBody<T>(schema: z.Schema<T>): RequestHandler {
    return (req, res, next) => {
    const validation = schema.safeParse(req.body);
    if (validation.success) {
        next();
    }else {
        throw Error('Données invalides.');
    }
}

}
