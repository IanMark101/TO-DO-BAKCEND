import prisma from "@/lib/prisma";
import { UserRepository } from "@/repositories/user.repository";
import { TokenType } from "@/generated/prisma";

export async function VerifyEmailService(token: string) {
  const userRepository = new UserRepository();
  try {
    const verificationToken = await prisma.token.findUnique({ where: { token } });
    
    if (!verificationToken || verificationToken.type !== TokenType.EMAIL_VERIFY || verificationToken.expiresAt < new Date()) {
       return { code: 400, status: "error", message: "Invalid or expired token" };
    }

    await userRepository.markEmailVerified(verificationToken.userId);
    await prisma.token.delete({ where: { id: verificationToken.id } });

    return { code: 200, status: "success", message: "Email verified successfully" };
  } catch(error) {
     return { code: 500, status: "error", message: "Unable to verify email" };
  }
}
