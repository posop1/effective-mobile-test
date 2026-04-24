import { UserRole } from "@prisma/client";

import { env } from "../src/config/env";
import { prisma } from "../src/lib/prisma";
import { AppError } from "../src/shared/errors/app-error";
import { parseBirthDate } from "../src/shared/utils/date";
import { hashPassword } from "../src/shared/utils/password";

const seedAdmin = async (): Promise<void> => {
  if (!env.adminEmail || !env.adminPassword || !env.adminFullName || !env.adminBirthDate) {
    throw new AppError(
      500,
      "ADMIN_FULL_NAME, ADMIN_BIRTH_DATE, ADMIN_EMAIL and ADMIN_PASSWORD are required for seeding.",
    );
  }

  const email = env.adminEmail.toLowerCase();
  const existingAdmin = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (existingAdmin) {
    console.log(`Admin ${email} already exists.`);
    return;
  }

  await prisma.user.create({
    data: {
      fullName: env.adminFullName,
      birthDate: parseBirthDate(env.adminBirthDate),
      email,
      passwordHash: await hashPassword(env.adminPassword),
      role: UserRole.ADMIN,
    },
  });

  console.log(`Admin ${email} created.`);
};

seedAdmin()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
