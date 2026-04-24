import { UserRole } from "@prisma/client";

import { env } from "../../config/env";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../shared/errors/app-error";
import { hashPassword, verifyPassword } from "../../shared/utils/password";
import { generateSessionToken } from "../../shared/utils/session-token";
import { toUserResponse } from "../../shared/utils/user-response";
import { parseLoginPayload, parseRegisterPayload } from "./auth.validation";

export const registerUser = async (payload: unknown) => {
  const data = parseRegisterPayload(payload);

  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
    select: { id: true },
  });

  if (existingUser) {
    throw new AppError(409, "User with this email already exists.");
  }

  const user = await prisma.user.create({
    data: {
      fullName: data.fullName,
      birthDate: data.birthDate,
      email: data.email,
      passwordHash: await hashPassword(data.password),
      role: UserRole.USER,
    },
  });

  return toUserResponse(user);
};

export const loginUser = async (payload: unknown) => {
  const data = parseLoginPayload(payload);

  const user = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (!user) {
    throw new AppError(401, "Invalid email or password.");
  }

  if (!user.isActive) {
    throw new AppError(403, "User is blocked.");
  }

  const passwordMatches = await verifyPassword(data.password, user.passwordHash);

  if (!passwordMatches) {
    throw new AppError(401, "Invalid email or password.");
  }

  const token = generateSessionToken();
  const expiresAt = new Date(Date.now() + env.sessionTtlHours * 60 * 60 * 1000);

  await prisma.session.create({
    data: {
      token,
      userId: user.id,
      expiresAt,
    },
  });

  return {
    accessToken: token,
    expiresAt: expiresAt.toISOString(),
    user: toUserResponse(user),
  };
};
