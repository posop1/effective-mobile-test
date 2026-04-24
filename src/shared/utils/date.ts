import { AppError } from "../errors/app-error";

export const parseBirthDate = (value: string): Date => {
  const normalizedValue = value.trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalizedValue)) {
    throw new AppError(400, "birthDate must be in YYYY-MM-DD format.");
  }

  const date = new Date(`${normalizedValue}T00:00:00.000Z`);

  if (Number.isNaN(date.getTime())) {
    throw new AppError(400, "birthDate is invalid.");
  }

  if (date.toISOString().slice(0, 10) !== normalizedValue) {
    throw new AppError(400, "birthDate is invalid.");
  }

  if (date > new Date()) {
    throw new AppError(400, "birthDate cannot be in the future.");
  }

  return date;
};

export const toDateOnlyString = (value: Date): string => value.toISOString().slice(0, 10);
