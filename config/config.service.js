import dotenv from "dotenv"
import path from 'path';
export const NODE_ENV=process.env.NODE_ENV

const envpath={
    dev: path.resolve("./config/.env.dev"),
    prod:path.resolve("./config/.env.prod")
}

dotenv.config({path:envpath[NODE_ENV || "dev"]})

export const PORT =process.env.port || 3000;
export const DB_URI =process.env.DB_URI || "";
export const JWT_SECRET =process.env.JWT_SECRET || "";
export const SALT_ROUNDS =process.env.SALT_ROUNDS ;
export const PHONE_SECRET =process.env.PHONE_SECRET ;
