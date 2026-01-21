import { Router } from "express";
import { RegisterController } from "../controller/userController.js";

const router = Router();

// router.get("/", (req, res) => {
//   return res.json("Hello nove");
// });

router.post("/register", RegisterController);
export default router;
