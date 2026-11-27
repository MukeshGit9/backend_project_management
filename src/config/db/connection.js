import mongoose from "mongoose";
import { MONGO_URL } from "../env.js";


const connectionDB =async function(){
    try {
        if(!MONGO_URL){
            console.error("MONGO_URL is required to connect with Database")
        }
        await mongoose.connect(MONGO_URL)
        console.log("MongoDB is Connected successfully")
    } catch (error) {
        console.error("Something is wrong when connecting with DB", error);
        process.exit(1)
    }
}

export default connectionDB;