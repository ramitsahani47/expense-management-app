

import { Request, Response, NextFunction } from "express";
import { logger } from "../logger/logger";
import ApiError from "../utils/ApiError";
import { success } from "zod";


export const errorMiddleware = (
    error: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    logger.error(error);


    if (error instanceof ApiError) {
        return res.status(error.statusCode).json({
            success: false,
            message: error.message
        })
    }

    return res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};