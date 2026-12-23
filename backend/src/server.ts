
import dotenv from "dotenv";
import { logger } from "./logger/logger";


// Load .env file first 
dotenv.config();


import app from './app';


const port = 5000;


app.listen((port), () => {
    logger.info(`Server running on http://localhost:${port}`)
})