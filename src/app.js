import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import userRouter from './modules/user/user.route.js';
import projectRouter from './modules/project/project.route.js';
import taskRouter from './modules/task/task.route.js'

const app = express();

app.use(express.json())
app.use(helmet())
app.use(cors())

app.get('/', (req, res) => {
    res.send("Ok, Project Management Server is running")
})

app.use('/api/v1/auth', userRouter)
app.use('/api/v1', projectRouter)
app.use('/api/v1', taskRouter)

export default app;