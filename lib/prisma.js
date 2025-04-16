import { PrismaClient } from "@prisma/client";

export const db = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = db;
}


//todo-->

// This code initializes a Prisma client (PrismaClient) and ensures it is shared across server requests in development by storing it in globalThis.prisma, which prevents creating multiple instances and reduces overhead. In production, a new client is created per request to avoid issues with global state. The pattern optimizes performance in development by reusing the same client instance, while ensuring proper database connection handling in production.