import { UserRepository } from "@/repositories/user.repository";
import { TokenRepository } from "@/repositories/token.repository";
import { sendVerificationEmail } from "@/lib/email";
import crypto from "crypto";

export async function ResendEmailVerificationService(email: string) {
  const userRepository = new UserRepository();
  const tokenRepository = new TokenRepository();

  try {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      return { code: 200, status: "success", message: "If an account exists, a new verification email has been sent." };
    }

    if (user.emailVerified) {
      return { code: 400, status: "error", message: "Email is already verified" };
    }

    // Generate a new token
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    await tokenRepository.createEmailVerificationToken(user.id, token, expiresAt);

    sendVerificationEmail(user.email!, token).catch(console.error);

    return {
      code: 200,
      status: "success",
      message: "If an account exists, a new verification email has been sent."
    };
  } catch (error) {
    console.error("ResendEmailVerificationService Error", error);
    return { code: 500, status: "error", message: "Internal server error" };
  }
}
