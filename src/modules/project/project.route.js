import { Router } from "express";
import { projectSchema, updateProjectSchema } from "./project.valiadtion.js";
import { projectAllUserController, projectCreateController, projectDeleteController, projectUpdateController } from "./project.controller.js";
import payloadValidate from "../../middlewares/payloadValidate.js";
import { authenticateToken } from "../../middlewares/authValidate.js";

const router = Router();

router.post('/project', authenticateToken, payloadValidate(projectSchema), projectCreateController);
router.put('/project/:projectId', authenticateToken, payloadValidate(updateProjectSchema), projectUpdateController)
router.delete('/project/:projectId', authenticateToken, projectDeleteController)
router.get('/projects', authenticateToken, projectAllUserController)

export default router;