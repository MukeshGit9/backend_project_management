import Router from 'express'
import { taskSchema, updateTaskSchema } from './task.valiadtion.js';
import { taskAllUserController, taskCreateController, taskDeleteController, taskUpdateController } from './task.controller.js';
import payloadValidate from '../../middlewares/payloadValidate.js';
import { authenticateToken } from '../../middlewares/authValidate.js';
const router = Router();

router.post('/task',authenticateToken, payloadValidate(taskSchema), taskCreateController);
router.put('/task/:taskId',authenticateToken, payloadValidate(updateTaskSchema), taskUpdateController)
router.delete('/task/:taskId',authenticateToken, taskDeleteController)
router.get('/tasks/:projectId',authenticateToken, taskAllUserController)

export default router;