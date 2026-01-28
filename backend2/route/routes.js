import { Router } from "express";
import {
  loginController,
  RegisterController,
  refreshController,
  logoutController,
  profileController,
  authenticateToken,
} from "../controller/userController.js";

const router = Router();

router.post("/register", RegisterController);
router.post("/login", loginController);
router.post("/refreshToken", refreshController);
router.post("/logout", logoutController);
router.post("/profile", authenticateToken, profileController);

export default router;
