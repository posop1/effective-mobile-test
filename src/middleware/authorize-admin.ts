import type { NextFunction, Request, Response } from "express";

import { AppError } from "../shared/errors/app-error";

export const authorizeAdmin = (request: Request, _response: Response, next: NextFunction): void => {
  if (!request.authUser) {
    next(new AppError(401, "Authentication is required."));
    return;
  }

  if (request.authUser.role !== "ADMIN") {
    next(new AppError(403, "Admin access is required."));
    return;
  }

  next();
};
