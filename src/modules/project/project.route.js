import { Router } from "express";
import { projectSchema, updateProjectSchema } from "./project.valiadtion.js";
import { projectAllUserController, projectCreateController, projectDeleteController, projectUpdateController } from "./project.controller.js";
import payloadValidate from "../../middlewares/payloadValidate.js";

const router = Router();

router.post('/project', payloadValidate(projectSchema), projectCreateController);
router.put('/project/:projectId', payloadValidate(updateProjectSchema), projectUpdateController)
router.delete('/project/:projectId', projectDeleteController)
router.get('/projects/:userId', projectAllUserController)

export default router;