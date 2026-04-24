import type { Request, Response } from "express";

import { loginUser, registerUser } from "./auth.service";

export const register = async (request: Request, response: Response): Promise<void> => {
  const user = await registerUser(request.body);

  response.status(201).json(user);
};

export const login = async (request: Request, response: Response): Promise<void> => {
  const session = await loginUser(request.body);

  response.status(200).json(session);
};
