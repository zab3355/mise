import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import fetch from "node-fetch";
import { normalizeRecipeName, RecipeRequestSchema, Recipe, scaleRecipeForServings } from "./recipe.schema";
import { resolveProvider } from "./providers";
import { ONE_DAY_MS, TTLCache } from "./util/cache";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;
const provider = resolveProvider();
const cache = new TTLCache<Recipe>(ONE_DAY_MS);

app.disable("x-powered-by");
// SECURITY: requests arrive via host nginx -> web nginx -> api, so trust two
// proxy hops to get the real client IP for rate limiting.
app.set("trust proxy", 2);

// SECURITY: only the mise front-end may call this API from a browser.
const allowedOrigins = (process.env.CORS_ORIGINS || "https://mise.zabrown.com,http://localhost:5173,http://localhost:4173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);
app.use(cors({ origin: (origin, cb) => cb(null, !origin || allowedOrigins.includes(origin)) }));
app.use(express.json({ limit: "16kb" }));

// SECURITY: every /api call spends paid LLM / Unsplash quota. Throttle per IP
// (fixed window, in memory) so the endpoints can't be scripted into a bill.
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = Number(process.env.RATE_LIMIT_PER_MINUTE || 20);
const hits = new Map<string, { start: number; count: number }>();
app.use("/api", (req, res, next) => {
  const now = Date.now();
  const key = req.ip || "unknown";
  const entry = hits.get(key);
  if (!entry || now - entry.start > RATE_WINDOW_MS) {
    if (hits.size > 10_000) hits.clear();
    hits.set(key, { start: now, count: 1 });
    return next();
  }
  entry.count += 1;
  if (entry.count > RATE_MAX) {
    res.setHeader("Retry-After", Math.ceil((entry.start + RATE_WINDOW_MS - now) / 1000));
    return res.status(429).json({ error: "Too many requests. Please slow down." });
  }
  return next();
});

// Errors whose text is safe (and useful) to show end users. Anything else —
// e.g. upstream Groq API errors — is logged server-side and replaced.
const PUBLIC_ERROR_PREFIXES = ["Only food or recipe requests", "Recipe generation failed", "Recipe is missing"];
const publicErrorMessage = (error: unknown) => {
  const message = error instanceof Error ? error.message : "";
  return PUBLIC_ERROR_PREFIXES.some((p) => message.startsWith(p)) ? message : "Could not generate that recipe. Please try again.";
};

app.get("/health", (_req, res) => {
  res.json({ status: "ok", provider: provider.name });
});

app.post("/api/recipe", async (req, res) => {
  const parsed = RecipeRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid request", details: parsed.error.flatten() });
  }

  const { name, servings } = parsed.data;
  const cacheKey = `${provider.name}:${normalizeRecipeName(name)}`;

  try {
    const { value: recipe, fromCache } = await cache.getOrSet(cacheKey, () => provider.generateRecipe({ name, servings }));
    // Scale for any servings >= 1, no validation
    const scaledRecipe = scaleRecipeForServings(recipe, servings ?? 1);

    return res.json({
      data: scaledRecipe,
      meta: { provider: provider.name, cached: fromCache, servings }
    });
  } catch (error) {
    console.error("Recipe generation error:", error);
    return res.status(500).json({ error: publicErrorMessage(error) });
  }
});


const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY;
const imageCache = new Map<string, string>();
const IMAGE_CACHE_MAX = 1000;

app.post("/api/image", async (req, res) => {
  try {
    const prompt = req.body?.prompt;
    // SECURITY: must be a short string (was any JSON value, unbounded).
    if (typeof prompt !== "string" || !prompt.trim()) return res.status(400).json({ error: "Missing prompt" });
    if (prompt.length > 200) return res.status(400).json({ error: "Prompt too long" });

    // Return cached image if available
    if (imageCache.has(prompt)) {
      return res.json({ url: imageCache.get(prompt) });
    }

    // Check if Unsplash key is configured
    if (!UNSPLASH_ACCESS_KEY) {
      console.warn("UNSPLASH_ACCESS_KEY not configured, returning null");
      return res.json({ url: null });
    }

    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(prompt)}&per_page=1&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`;
    const response = await fetch(url);
    const data: any = await response.json();
    const imageUrl = data?.results?.[0]?.urls?.regular || null;

    if (imageUrl) {
      // SECURITY: bound memory — evict the oldest entry once full.
      if (imageCache.size >= IMAGE_CACHE_MAX) {
        const oldest = imageCache.keys().next().value;
        if (oldest !== undefined) imageCache.delete(oldest);
      }
      imageCache.set(prompt, imageUrl);
    }

    res.json({ url: imageUrl });
  } catch (err) {
    console.error("Image fetch error:", err);
    res.status(500).json({ url: null });
  }
});

app.listen(port, () => {
  console.log(`mise. api listening on http://localhost:${port}`);
});
