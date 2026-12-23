
import rateLimit from "express-rate-limit";
import { env } from "../config/env"
import {Request , Response , NextFunction} from "express"


 const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // 5 requests

    message: {
        success: false,
        message: "Too many login attempts. Please try again after 15 minutes."
    },

    standardHeaders: true,
    legacyHeaders: false
    
 });

export const loginLimiter =
    env.NODE_ENV === "test"
        ? (_req: Request, _res: Response, next: NextFunction) => next()
        : limiter