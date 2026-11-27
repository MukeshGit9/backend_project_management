import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();

app.use(express.json())
app.use(helmet())
app.use(cors())

app.get('/',(req, res)=>{
    res.send("Ok, Project Management Server is running")
})

export default app;