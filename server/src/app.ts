import cors from "cors";
import express, { ErrorRequestHandler } from "express";
import { rateLimit } from "express-rate-limit";
import { AppConfig } from "./config";
import { RecipeProvider } from "./providers/types";
import { Recipe } from "./recipe.schema";
import { createImageRouter } from "./routes/image";
import { createRecipeRouter } from "./routes/recipe";
import { ImageSearch } from "./services/imageSearch";
import { ONE_DAY_MS, TTLCache } from "./util/cache";

const JSON_BODY_LIMIT = "16kb";
const RATE_LIMIT_WINDOW_MS = 60_000;
const CACHE_MAX_ENTRIES = 1000;

export type AppDependencies = {
  config: AppConfig;
  provider: RecipeProvider;
  imageSearch?: ImageSearch;
};

export const createApp = ({ config, provider, imageSearch }: AppDependencies) => {
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", config.trustProxyHops);

  app.use(cors({ origin: config.corsOrigins }));
  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", provider: provider.name });
  });

  app.use(
    "/api",
    rateLimit({
      windowMs: RATE_LIMIT_WINDOW_MS,
      limit: config.rateLimitPerMinute,
      standardHeaders: "draft-8",
      legacyHeaders: false,
      message: { error: "Too many requests. Please slow down." }
    })
  );

  app.use("/api/recipe", createRecipeRouter(provider, new TTLCache<Recipe>(ONE_DAY_MS, CACHE_MAX_ENTRIES)));
  app.use("/api/image", createImageRouter(imageSearch, new TTLCache<string | null>(ONE_DAY_MS, CACHE_MAX_ENTRIES)));

  app.use((_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
    const status = typeof err?.status === "number" && err.status >= 400 && err.status < 500 ? err.status : 500;
    if (status === 500) console.error("Unhandled error:", err);
    res.status(status).json({ error: status === 500 ? "Internal server error" : "Invalid request" });
  };
  app.use(errorHandler);

  return app;
};
