import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@prisma/client";

import { env } from "../config/env";
import { AppError } from "../shared/errors/app-error";

const createAdapter = (): PrismaMariaDb => {
  const databaseUrl = new URL(env.databaseUrl);

  if (databaseUrl.protocol !== "mysql:") {
    throw new AppError(500, "DATABASE_URL must start with mysql://");
  }

  const database = databaseUrl.pathname.replace(/^\//, "");
  const port = databaseUrl.port ? Number(databaseUrl.port) : undefined;

  if (!database) {
    throw new AppError(500, "DATABASE_URL must include a database name.");
  }

  if (databaseUrl.port && (!Number.isInteger(port) || port <= 0)) {
    throw new AppError(500, "DATABASE_URL must include a valid port.");
  }

  const adapterConfig = {
    host: databaseUrl.hostname,
    user: decodeURIComponent(databaseUrl.username),
    password: decodeURIComponent(databaseUrl.password),
    database,
    ...(port ? { port } : {}),
  };

  if (!adapterConfig.host || !adapterConfig.user) {
    throw new AppError(500, "DATABASE_URL must include host and user.");
  }

  return new PrismaMariaDb(adapterConfig);
};

declare global {
  var prisma: PrismaClient | undefined;
}

export const prisma =
  globalThis.prisma ??
  new PrismaClient({
    adapter: createAdapter(),
    log: process.env.NODE_ENV === "development" ? ["query", "warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = prisma;
}
