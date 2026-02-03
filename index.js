import e from "express";
import mongoose from "mongoose";
import { serverPort , dbConnectionUrl } from "./env_export.js";


// express instance 
const app = new e();


// init the db connection
mongoose.connect(dbConnectionUrl)
.then(() => {
    console.log(`db is ready`)
    // init the express server
    try {
        app.listen(serverPort || 3000 , () => {
        console.log(`server is running on port ${serverPort}`)
    })
    } catch (error) {
        console.error(error)
    }
})
.catch((error) => {
    console.error(error)
})