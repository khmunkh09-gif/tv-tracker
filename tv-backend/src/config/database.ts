// Энэ файл Prisma Client-ийг singleton болгоно.
// Serverless (Vercel) болон local development орчинд connection pool дахин үүсгэхгүй.
// Neon PostgreSQL-тэй PrismaPg driver adapter ашиглан холбогдоно.

import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  adapter: PrismaPg | undefined;
};

function getAdapter(): PrismaPg {
  if (globalForPrisma.adapter) return globalForPrisma.adapter;

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL environment variable is required.");
  }

  const adapter = new PrismaPg({ connectionString: databaseUrl });
  globalForPrisma.adapter = adapter;
  return adapter;
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter: getAdapter(),
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

globalForPrisma.prisma = prisma;

// Database холболтыг бодитоор шалгах (driver adapter үед query ажиллуулж баталгаажуулна)
export async function connectDatabase(): Promise<void> {
  try {
    await prisma.$connect();
    await prisma.$queryRaw`SELECT 1`;
    console.info("✅ Connected to Neon PostgreSQL");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    throw error;
  }
}

// Graceful shutdown үед database-с салгах
export async function disconnectDatabase(): Promise<void> {
  await prisma.$disconnect();
  console.info("Disconnected from database");
}

export default prisma;
