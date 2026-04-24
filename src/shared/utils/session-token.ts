import { randomBytes } from "node:crypto";

export const generateSessionToken = (): string => randomBytes(48).toString("hex");
