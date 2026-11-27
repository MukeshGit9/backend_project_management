import { Router } from "express";
import payloadValidate from "../../middlewares/payloadValidate.js";
import { userSchema } from "./user.valiadtion.js";
import { signUpUserController } from "./user.controller.js";

const router = Router();

router.post('/signup', payloadValidate(userSchema), signUpUserController);

export default router;