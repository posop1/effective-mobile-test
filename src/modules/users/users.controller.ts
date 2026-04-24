import type { Request, Response } from "express";

import { getPathParam } from "../../shared/utils/request";
import { blockUser, getUserById, listUsers } from "./users.service";

export const getUser = async (request: Request, response: Response): Promise<void> => {
  const user = await getUserById(getPathParam(request.params.id, "id"));

  response.status(200).json(user);
};

export const getUsers = async (_request: Request, response: Response): Promise<void> => {
  const users = await listUsers();

  response.status(200).json(users);
};

export const blockUserById = async (request: Request, response: Response): Promise<void> => {
  const user = await blockUser(getPathParam(request.params.id, "id"));

  response.status(200).json(user);
};
