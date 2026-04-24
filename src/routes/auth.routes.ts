import { Router } from "express";
import { AuthController } from "@/controllers/auth.controller";

const router = Router();

router.post("/signup", AuthController.signup);
router.post("/login", AuthController.login);
router.post("/verify-email", AuthController.verifyEmail);
router.post("/refresh", AuthController.refreshToken);
router.post("/resend-verification", AuthController.resendVerification);

export default router;
