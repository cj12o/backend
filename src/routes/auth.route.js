import { Router } from "express";
import { registerUser ,loginUser} from "../controllers/auth.controller.js";
import {userRegisterValidator } from "../validators/index.js";
import { validate } from "../middlewares/validator.middleware.js";

const router=Router()
router.route("/register").post(userRegisterValidator(),validate,registerUser)//explain?? vid 125
router.route("/login").post(loginUser)

export default router

