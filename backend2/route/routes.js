import { Router } from "express";
import {
  loginController,
  RegisterController,
} from "../controller/userController.js";

const router = Router();

router.post("/register", RegisterController);
router.post("/login", loginController);
export default router;
