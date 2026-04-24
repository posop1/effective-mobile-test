import type { User, UserRole } from "@prisma/client";

import { toDateOnlyString } from "./date";

type UserResponseSource = Pick<
  User,
  "id" | "fullName" | "birthDate" | "email" | "isActive" | "createdAt" | "updatedAt"
> & {
  role: UserRole;
};

export const toUserResponse = (user: UserResponseSource) => ({
  id: user.id,
  fullName: user.fullName,
  birthDate: toDateOnlyString(user.birthDate),
  email: user.email,
  role: user.role.toLowerCase(),
  isActive: user.isActive,
  createdAt: user.createdAt.toISOString(),
  updatedAt: user.updatedAt.toISOString(),
});
