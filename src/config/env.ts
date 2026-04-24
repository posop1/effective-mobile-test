import "dotenv/config";

import { AppError } from "../shared/errors/app-error";

const requiredEnvironmentVariables = ["DATABASE_URL"] as const;

for (const variableName of requiredEnvironmentVariables) {
  if (!process.env[variableName]) {
    throw new AppError(500, `Environment variable ${variableName} is required.`);
  }
}

const parsePort = (value: string | undefined): number => {
  if (!value) {
    return 3000;
  }

  const port = Number(value);

  if (!Number.isInteger(port) || port <= 0) {
    throw new AppError(500, "PORT must be a positive integer.");
  }

  return port;
};

const parseSessionTtlHours = (value: string | undefined): number => {
  if (!value) {
    return 24;
  }

  const ttl = Number(value);

  if (!Number.isInteger(ttl) || ttl <= 0) {
    throw new AppError(500, "SESSION_TTL_HOURS must be a positive integer.");
  }

  return ttl;
};

export const env = {
  port: parsePort(process.env.PORT),
  databaseUrl: process.env.DATABASE_URL as string,
  sessionTtlHours: parseSessionTtlHours(process.env.SESSION_TTL_HOURS),
  adminFullName: process.env.ADMIN_FULL_NAME,
  adminBirthDate: process.env.ADMIN_BIRTH_DATE,
  adminEmail: process.env.ADMIN_EMAIL,
  adminPassword: process.env.ADMIN_PASSWORD,
};
