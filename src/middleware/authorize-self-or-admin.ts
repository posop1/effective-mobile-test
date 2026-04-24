import type { NextFunction, Request, Response } from "express";

import { AppError } from "../shared/errors/app-error";

export const authorizeSelfOrAdmin = (
  request: Request,
  _response: Response,
  next: NextFunction,
): void => {
  if (!request.authUser) {
    next(new AppError(401, "Authentication is required."));
    return;
  }

  const requestedUserId = request.params.id;
  const isAdmin = request.authUser.role === "ADMIN";
  const isSelf = request.authUser.id === requestedUserId;

  if (!isAdmin && !isSelf) {
    next(new AppError(403, "Access denied."));
    return;
  }

  next();
};
