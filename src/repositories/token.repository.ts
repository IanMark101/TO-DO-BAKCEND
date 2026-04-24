import prisma from "@/lib/prisma";
import { TokenType } from "@/generated/prisma";

export class TokenRepository {

  async createRefreshToken(data: { userId: string; token: string; expiresAt: Date }) {
    return await prisma.token.create({
      data: {
        userId: data.userId,
        token: data.token,
        type: TokenType.REFRESH,
        expiresAt: data.expiresAt,
      },
    });
  }


  async createEmailVerificationToken(userId: string, token: string, expiresAt: Date) {
    return await prisma.token.create({
      data: {
        userId,
        token,
        type: TokenType.EMAIL_VERIFY,
        expiresAt,
      },
    });
  }
}
