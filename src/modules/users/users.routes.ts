import { Router } from "express";

import { authenticate } from "../../middleware/authenticate";
import { authorizeAdmin } from "../../middleware/authorize-admin";
import { authorizeSelfOrAdmin } from "../../middleware/authorize-self-or-admin";
import { blockUserById, getUser, getUsers } from "./users.controller";

export const usersRouter = Router();

usersRouter.use(authenticate);
usersRouter.get("/", authorizeAdmin, getUsers);
usersRouter.get("/:id", authorizeSelfOrAdmin, getUser);
usersRouter.patch("/:id/block", authorizeSelfOrAdmin, blockUserById);
