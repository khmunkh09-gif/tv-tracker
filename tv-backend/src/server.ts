// Энэ файл server entry point.
// Local орчинд HTTP server асаана, Vercel-д serverless handler export хийнэ.

import "dotenv/config";
import { createServer, type Server } from "http";
import { createApp } from "./app.js";
import { connectDatabase, disconnectDatabase } from "./config/database.js";
import { getConfig } from "./config/env.js";

type ExpressApp = ReturnType<typeof createApp>;

let cachedApp: ExpressApp | null = null;
let cachedAppPromise: Promise<ExpressApp> | null = null;
let cachedServer: Server | null = null;

const isVercel = process.env.NODE_ENV === "production" && process.env.VERCEL === "1";

/**
 * App болон database холболтыг нэг удаа initialize хийх (cold-start race condition-гүй)
 */
async function initializeApp(): Promise<ExpressApp> {
  if (cachedApp) return cachedApp;
  if (cachedAppPromise) return cachedAppPromise;

  cachedAppPromise = (async () => {
    const config = getConfig();
    await connectDatabase();

    const app = createApp({
      allowedOrigins: config.allowedOrigins,
      clerkPublishableKey: config.clerkPublishableKey,
      clerkSecretKey: config.clerkSecretKey,
    });

    if (!isVercel) {
      cachedServer = createServer(app);
      cachedServer.listen(config.port, () => {
        console.info(`🚀 CINEMORA API listening on port ${config.port}.`);
        console.info(`📍 Health check: http://localhost:${config.port}/health`);
        console.info(`🌍 Allowed origins: ${config.allowedOrigins.join(", ")}`);
      });

      const shutdown = async (signal: string) => {
        console.info(`\nReceived ${signal}; shutting down gracefully...`);
        try {
          if (cachedServer) {
            await new Promise<void>((resolve, reject) => {
              cachedServer!.close((err) => (err ? reject(err) : resolve()));
            });
          }
          await disconnectDatabase();
          console.info("Shutdown complete.");
          process.exit(0);
        } catch (error) {
          console.error("Shutdown error:", error);
          process.exit(1);
        }
      };

      process.once("SIGINT", () => void shutdown("SIGINT"));
      process.once("SIGTERM", () => void shutdown("SIGTERM"));
    }

    cachedApp = app;
    return app;
  })();

  try {
    return await cachedAppPromise;
  } catch (error) {
    cachedAppPromise = null;
    throw error;
  }
}

// Vercel serverless function handler
export default async function handler(request: any, response: any) {
  const app = await initializeApp();
  return app(request, response);
}

// Local development / standalone server startup
if (!isVercel) {
  initializeApp().catch((error) => {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  });
}
