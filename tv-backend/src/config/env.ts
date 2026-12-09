// Энэ файл environment variable-уудыг шалгаж, config объект үүсгэнэ.
// Бүх шаардлагатай variable байгаа эсэхийг шалгана.

export interface AppConfig {
  port: number;
  allowedOrigins: string[];
  clerkSecretKey: string;
  clerkPublishableKey: string;
  databaseUrl: string;
  nodeEnv: string;
}

export function getConfig(): AppConfig {
  // Шаардлагатай environment variable-ууд
  const required = [
    "DATABASE_URL",
    "CLERK_SECRET_KEY",
    "CLERK_PUBLISHABLE_KEY",
  ];

  const missing = required.filter((key) => !process.env[key]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`
    );
  }

  // Port тохируулах (default: 4000)
  const port = Number(process.env.PORT || 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
  }

  // CORS origin-уудыг тохируулах
  const allowedOrigins = (process.env.API_ORIGINS || "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  return {
    allowedOrigins,
    clerkSecretKey: process.env.CLERK_SECRET_KEY!,
    clerkPublishableKey: process.env.CLERK_PUBLISHABLE_KEY!,
    databaseUrl: process.env.DATABASE_URL!,
    port,
    nodeEnv: process.env.NODE_ENV || "development",
  };
}