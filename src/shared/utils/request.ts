import { AppError } from "../errors/app-error";

export const getBearerToken = (authorizationHeader: string | undefined): string | null => {
  if (!authorizationHeader) {
    return null;
  }

  const [scheme, token] = authorizationHeader.split(" ");

  if (scheme !== "Bearer" || !token) {
    return null;
  }

  return token.trim();
};

export const getPathParam = (value: string | string[] | undefined, fieldName: string): string => {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new AppError(400, `${fieldName} path parameter is required.`);
  }

  return value.trim();
};
