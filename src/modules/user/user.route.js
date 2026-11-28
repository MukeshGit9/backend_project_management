import { Router } from "express";
import payloadValidate from "../../middlewares/payloadValidate.js";
import { loginSchema, userSchema } from "./user.valiadtion.js";
import { loginUserController, signUpUserController } from "./user.controller.js";

const router = Router();

router.post('/auth/signup',  payloadValidate(userSchema), signUpUserController);
router.post('/auth/login', payloadValidate(loginSchema), loginUserController);

export default router;