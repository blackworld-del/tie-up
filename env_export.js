import dotenv  from "dotenv";

// dotenv init
dotenv.config()


export const serverPort = process.env.API_PORT ;
export const dbConnectionUrl = process.env.DB_CONNECTION_URL;