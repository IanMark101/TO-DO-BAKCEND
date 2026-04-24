import { UserRepository } from "@/repositories/user.repository";
import { TokenRepository } from "@/repositories/token.repository";
import { hashPassword } from "@/utils/password";
import { sendVerificationEmail } from "@/lib/email";
import { SignupInput } from "@/schema/auth/signup.schema";
import crypto from "crypto";

export async function SignupUserService(data: SignupInput) {
  const userRepository = new UserRepository();
  const tokenRepository = new TokenRepository();

  try {
    const existingUser = await userRepository.findByEmail(data.email);
    if (existingUser) {
      return { code: 400, status: "error", message: "Email already exists" };
    }

    const hashedPassword = await hashPassword(data.password);
    const user = await userRepository.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
    });

    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    await tokenRepository.createEmailVerificationToken(user.id, token, expiresAt);

    sendVerificationEmail(user.email!, token).catch(console.error);

    return {
      code: 201,
      status: "success",
      message: "User registered. Please check your email to verify your account.",
      data: { user }
    };
  } catch (error) {
    console.error("SignupUserService Error", error);
    return { code: 500, status: "error", message: "Unable to register user" };
  }
}
