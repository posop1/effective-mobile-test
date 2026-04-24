import type { NextFunction, Request, Response } from "express";

import { prisma } from "../lib/prisma";
import { AppError } from "../shared/errors/app-error";
import { getBearerToken } from "../shared/utils/request";

export const authenticate = async (
  request: Request,
  _response: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = getBearerToken(request.header("authorization"));

    if (!token) {
      throw new AppError(401, "Authentication token is required.");
    }

    const session = await prisma.session.findUnique({
      where: { token },
      include: {
        user: {
          select: {
            id: true,
            role: true,
            isActive: true,
          },
        },
      },
    });

    if (!session || session.expiresAt < new Date()) {
      throw new AppError(401, "Authentication token is invalid or expired.");
    }

    if (!session.user.isActive) {
      throw new AppError(403, "User is blocked.");
    }

    request.authToken = token;
    request.authUser = session.user;
    next();
  } catch (error) {
    next(error);
  }
};
