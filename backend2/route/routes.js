import { Router } from "express";
import {
  loginController,
  RegisterController,
  refreshController,
  logoutController,
  profileController,
  authenticateToken,
  changePasswordController,
} from "../controller/userController.js";

const router = Router();

router.post("/register", RegisterController);
router.post("/login", loginController);
router.post("/refreshToken", refreshController);
router.post("/logout", logoutController);
router.post("/profile", authenticateToken, profileController);
router.post("/change-password", authenticateToken, changePasswordController);

export default router;
