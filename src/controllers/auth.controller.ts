import { Request, Response } from "express";
import { SignupUserService, LoginCredentialsService, VerifyEmailService, RefreshTokenService, ResendEmailVerificationService } from "@/services/auth";
import { signupSchema, loginSchema, verifyEmailSchema, refreshTokenSchema, resendVerificationSchema } from "@/schema/auth";

export class AuthController {
  static async signup(req: Request, res: Response) {
    try {
      const parsed = signupSchema.parse(req);
      const result = await SignupUserService(parsed.body);
      res.status(result.code).json(result);
    } catch (error: any) {
      res.status(400).json({ status: "error", message: error.errors || error.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const parsed = loginSchema.parse(req);
      const result = await LoginCredentialsService(parsed.body.email, parsed.body.password);
      res.status(result.code).json(result);
    } catch (error: any) {
      res.status(400).json({ status: "error", message: error.errors || error.message });
    }
  }

  static async verifyEmail(req: Request, res: Response) {
    try {
      const parsed = verifyEmailSchema.parse(req);
      const result = await VerifyEmailService(parsed.body.token);
      res.status(result.code).json(result);
    } catch (error: any) {
      res.status(400).json({ status: "error", message: error.errors || error.message });
    }
  }

  static async refreshToken(req: Request, res: Response) {
    try {
      const parsed = refreshTokenSchema.parse(req);
      const result = await RefreshTokenService(parsed.body.refreshToken);
      res.status(result.code).json(result);
    } catch (error: any) {
      res.status(400).json({ status: "error", message: error.errors || error.message });
    }
  }

  static async resendVerification(req: Request, res: Response) {
    try {
      const parsed = resendVerificationSchema.parse(req);
      const result = await ResendEmailVerificationService(parsed.body.email);
      res.status(result.code).json(result);
    } catch (error: any) {
      res.status(400).json({ status: "error", message: error.errors || error.message });
    }
  }
}
