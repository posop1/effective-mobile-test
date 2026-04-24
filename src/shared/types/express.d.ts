import type { UserRole } from "@prisma/client";

declare global {
  namespace Express {
    interface Request {
      authUser?: {
        id: string;
        role: UserRole;
        isActive: boolean;
      };
      authToken?: string;
    }
  }
}

export {};
