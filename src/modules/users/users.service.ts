import { prisma } from "../../lib/prisma";
import { AppError } from "../../shared/errors/app-error";
import { toUserResponse } from "../../shared/utils/user-response";

const userSelection = {
  id: true,
  fullName: true,
  birthDate: true,
  email: true,
  role: true,
  isActive: true,
  createdAt: true,
  updatedAt: true,
} as const;

export const getUserById = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: userSelection,
  });

  if (!user) {
    throw new AppError(404, "User not found.");
  }

  return toUserResponse(user);
};

export const listUsers = async () => {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "asc" },
    select: userSelection,
  });

  return users.map(toUserResponse);
};

export const blockUser = async (id: string) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, isActive: true },
  });

  if (!user) {
    throw new AppError(404, "User not found.");
  }

  if (!user.isActive) {
    return getUserById(id);
  }

  await prisma.$transaction([
    prisma.user.update({
      where: { id },
      data: { isActive: false },
    }),
    prisma.session.deleteMany({
      where: { userId: id },
    }),
  ]);

  return getUserById(id);
};
