import { AppError } from "../../shared/errors/app-error";
import { parseBirthDate } from "../../shared/utils/date";

type RegisterPayload = {
  fullName: string;
  birthDate: Date;
  email: string;
  password: string;
};

type LoginPayload = {
  email: string;
  password: string;
};

const ensureObject = (value: unknown): Record<string, unknown> => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new AppError(400, "Request body must be an object.");
  }

  return value as Record<string, unknown>;
};

const parseString = (value: unknown, fieldName: string): string => {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new AppError(400, `${fieldName} is required.`);
  }

  return value.trim();
};

const parseEmail = (value: unknown): string => {
  const email = parseString(value, "email").toLowerCase();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    throw new AppError(400, "email must be valid.");
  }

  return email;
};

const parsePassword = (value: unknown): string => {
  const password = parseString(value, "password");

  if (password.length < 8) {
    throw new AppError(400, "password must be at least 8 characters long.");
  }

  return password;
};

export const parseRegisterPayload = (payload: unknown): RegisterPayload => {
  const body = ensureObject(payload);
  const fullName = parseString(body.fullName, "fullName");

  if (fullName.length < 3) {
    throw new AppError(400, "fullName must be at least 3 characters long.");
  }

  return {
    fullName,
    birthDate: parseBirthDate(parseString(body.birthDate, "birthDate")),
    email: parseEmail(body.email),
    password: parsePassword(body.password),
  };
};

export const parseLoginPayload = (payload: unknown): LoginPayload => {
  const body = ensureObject(payload);

  return {
    email: parseEmail(body.email),
    password: parsePassword(body.password),
  };
};
