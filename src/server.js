import app from "./app.js";
import connectionDB from "./config/db/connection.js";
import { PORT } from "./config/env.js";


async function startServer(){
    await connectionDB();
    
    app.listen(PORT,()=>{
        console.log("Server running on PORT", PORT)
    })
}

startServer();