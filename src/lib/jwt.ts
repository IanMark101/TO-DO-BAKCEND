import jwt from "jsonwebtoken";
import { ENV } from "@/config/env";

export const TokenExpiry = {
  ACCESS_TOKEN_EXPIRES: "15m",
  REFRESH_TOKEN_EXPIRES: "7d",
};

export const signAccessToken = (userId: string, role: string, expiresIn: string) => {
  return jwt.sign({ id: userId, role }, ENV.JWT_SECRET || "default_secret", {
    expiresIn: expiresIn as any,
  });
};

export const signRefreshToken = (userId: string, role: string, expiresIn: string) => {
  return jwt.sign({ id: userId, role }, ENV.JWT_REFRESH_SECRET || "default_refresh_secret", {
    expiresIn: expiresIn as any,
  });
};
