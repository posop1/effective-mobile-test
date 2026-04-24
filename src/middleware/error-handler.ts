import type { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";

import { AppError } from "../shared/errors/app-error";

export const errorHandler = (
  error: unknown,
  _request: Request,
  response: Response,
  next: NextFunction,
): void => {
  void next;

  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      message: error.message,
    });
    return;
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    response.status(409).json({
      message: "A record with the same unique value already exists.",
    });
    return;
  }

  console.error(error);

  response.status(500).json({
    message: "Internal server error.",
  });
};
