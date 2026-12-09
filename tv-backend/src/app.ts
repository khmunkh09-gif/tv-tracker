// Энэ файл Express application-ыг үүсгэдэг factory function.
// Middleware, CORS, Clerk auth, API routes, error handler-г энд холбоно.

import { clerkMiddleware } from "@clerk/express";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import apiRoutes from "./routes/index.js";

export interface AppOptions {
  allowedOrigins: string[];
  clerkPublishableKey: string;
  clerkSecretKey?: string;
}

/**
 * Express app үүсгэх factory function
 * Vercel serverless болон local development-д ашиглагдана
 */
export function createApp({
  allowedOrigins,
  clerkPublishableKey,
  clerkSecretKey,
}: AppOptions) {
  const app = express();

  // CORS тохиргоо
  const corsOptions: cors.CorsOptions = {
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      const error = new Error("Origin is not allowed by CORS.") as Error & { status?: number };
      error.status = 403;
      return callback(error);
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"],
    credentials: true,
  };

  // Security headers
  app.disable("x-powered-by");
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    })
  );

  // CORS middleware болон preflight
  app.use(cors(corsOptions));
  app.options("/{*splat}", cors(corsOptions));

  // JSON body parser
  app.use(express.json({ limit: "32kb" }));

  // Health check endpoint (auth шаардлагагүй)
  app.get("/health", (_request, response) => {
    response.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    });
  });

  // Clerk authentication middleware (token шалгаж request-д auth хавсаргана)
  app.use(
    clerkMiddleware({
      publishableKey: clerkPublishableKey,
      ...(clerkSecretKey ? { secretKey: clerkSecretKey } : {}),
    })
  );

  // API v1 routes
  app.use("/api/v1", apiRoutes);

  // 404 болон global error handler
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
