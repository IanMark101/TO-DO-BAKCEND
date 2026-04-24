import jwt from "jsonwebtoken";
import prisma from "@/lib/prisma";
import { ENV } from "@/config/env";
import { signAccessToken, signRefreshToken, TokenExpiry } from "@/lib/jwt";
import { TokenType } from "@/generated/prisma";
import { TokenRepository } from "@/repositories/token.repository";
import { UserRepository } from "@/repositories/user.repository";

export async function RefreshTokenService(tokenString: string) {
  const tokenRepository = new TokenRepository();
  const userRepository = new UserRepository();

  try {
    let decoded: any;
    try {
      decoded = jwt.verify(tokenString, ENV.JWT_REFRESH_SECRET as string);
    } catch (err) {
      return { code: 401, status: "error", message: "Invalid or expired refresh token" };
    }

    const dbToken = await prisma.token.findUnique({
      where: { token: tokenString },
    });

    if (!dbToken || dbToken.type !== TokenType.REFRESH || dbToken.expiresAt < new Date()) {
      return { code: 401, status: "error", message: "Invalid refresh token" };
    }

    const user = await userRepository.findById(decoded.id);
    if (!user) {
      return { code: 401, status: "error", message: "User no longer exists" };
    }

    await prisma.token.delete({ where: { id: dbToken.id } });

    const accessToken = signAccessToken(user.id, user.role, TokenExpiry.ACCESS_TOKEN_EXPIRES);
    const refreshToken = signRefreshToken(user.id, user.role, TokenExpiry.REFRESH_TOKEN_EXPIRES);

    await tokenRepository.createRefreshToken({
      userId: user.id,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });

    return {
      code: 200,
      status: "success",
      message: "Tokens refreshed successfully",
      data: {
        tokens: {
          accessToken,
          refreshToken,
          expiresIn: TokenExpiry.ACCESS_TOKEN_EXPIRES,
          refreshExpiresIn: TokenExpiry.REFRESH_TOKEN_EXPIRES,
        },
      },
    };
  } catch (error) {
    console.error("RefreshTokenService Error", error);
    return { code: 500, status: "error", message: "Internal server error" };
  }
}
