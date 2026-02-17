import { Router } from "express";
import {
  loginController,
  RegisterController,
  refreshController,
  logoutController,
  profileController,
  authenticateToken,
  changePasswordController,
  forgetPasswordController,
  resetPasswordController,
} from "../controller/userController.js";

const router = Router();

router.post("/register", RegisterController);
router.post("/login", loginController);
router.post("/refreshToken", refreshController);
router.post("/logout", logoutController);
router.post("/profile", authenticateToken, profileController);
router.post("/change-password", authenticateToken, changePasswordController);
router.post("/forget-password", forgetPasswordController);
router.post("/reset-password", resetPasswordController);

export default router;
