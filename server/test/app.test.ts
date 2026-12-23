import request from "supertest";
import { describe, expect, it, vi } from "vitest";
import { createApp } from "../src/app";
import { AppConfig, loadConfig } from "../src/config";
import { UserFacingError } from "../src/errors";
import { RecipeProvider } from "../src/providers/types";
import { Recipe } from "../src/recipe.schema";

const recipe: Recipe = {
  name: "Pancakes",
  description: "Fluffy pancakes",
  cookTimeMinutes: 20,
  difficulty: "Easy",
  variants: { base: { ingredients: [{ name: "flour", quantity: 50, unit: "g" }] } },
  instructions: [{ step: 1, text: "Mix and cook." }],
  image: { alt: "Pancakes", prompt: "pancakes" }
};

const baseConfig: AppConfig = {
  port: 0,
  corsOrigins: ["https://allowed.example"],
  rateLimitPerMinute: 100,
  trustProxyHops: 0
};

const makeProvider = (generateRecipe: RecipeProvider["generateRecipe"] = async () => recipe): RecipeProvider => ({
  name: "test",
  generateRecipe: vi.fn(generateRecipe)
});

describe("GET /health", () => {
  it("reports ok", async () => {
    const res = await request(createApp({ config: baseConfig, provider: makeProvider() })).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok", provider: "test" });
  });
});

describe("POST /api/recipe", () => {
  it("returns a recipe scaled to the requested servings", async () => {
    const res = await request(createApp({ config: baseConfig, provider: makeProvider() }))
      .post("/api/recipe")
      .send({ name: "pancakes", servings: 4 });
    expect(res.status).toBe(200);
    expect(res.body.data.variants.base.ingredients[0].quantity).toBe(200);
  });

  it("serves repeat requests from cache", async () => {
    const provider = makeProvider();
    const app = createApp({ config: baseConfig, provider });
    await request(app).post("/api/recipe").send({ name: "Pancakes" });
    const res = await request(app).post("/api/recipe").send({ name: "  pancakes " });
    expect(res.body.meta.cached).toBe(true);
    expect(provider.generateRecipe).toHaveBeenCalledTimes(1);
  });

  it.each([
    [{}],
    [{ name: "" }],
    [{ name: "x".repeat(101) }],
    [{ name: "soup", servings: 0 }],
    [{ name: "soup", servings: 101 }]
  ])("rejects invalid input %j", async (body) => {
    const res = await request(createApp({ config: baseConfig, provider: makeProvider() }))
      .post("/api/recipe")
      .send(body);
    expect(res.status).toBe(400);
  });

  it("returns user-facing provider errors as-is", async () => {
    const provider = makeProvider(async () => {
      throw new UserFacingError("Only food or recipe requests are supported.");
    });
    const res = await request(createApp({ config: baseConfig, provider })).post("/api/recipe").send({ name: "car" });
    expect(res.status).toBe(422);
    expect(res.body.error).toBe("Only food or recipe requests are supported.");
  });

  it("hides internal provider errors", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const provider = makeProvider(async () => {
      throw new Error("upstream said: internal detail");
    });
    const res = await request(createApp({ config: baseConfig, provider })).post("/api/recipe").send({ name: "soup" });
    expect(res.status).toBe(500);
    expect(res.body.error).not.toContain("internal detail");
  });

  it("rejects malformed JSON with a JSON error", async () => {
    const res = await request(createApp({ config: baseConfig, provider: makeProvider() }))
      .post("/api/recipe")
      .set("Content-Type", "application/json")
      .send("{bad json");
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Invalid request" });
  });
});

describe("POST /api/image", () => {
  it("returns the image URL and caches it", async () => {
    const imageSearch = vi.fn(async () => "https://images.example/pancakes.jpg");
    const app = createApp({ config: baseConfig, provider: makeProvider(), imageSearch });
    await request(app).post("/api/image").send({ prompt: "pancakes" });
    const res = await request(app).post("/api/image").send({ prompt: "pancakes" });
    expect(res.body).toEqual({ url: "https://images.example/pancakes.jpg" });
    expect(imageSearch).toHaveBeenCalledTimes(1);
  });

  it("returns null when image search is not configured", async () => {
    const res = await request(createApp({ config: baseConfig, provider: makeProvider() }))
      .post("/api/image")
      .send({ prompt: "pancakes" });
    expect(res.body).toEqual({ url: null });
  });

  it.each([[{}], [{ prompt: 42 }], [{ prompt: "x".repeat(201) }]])("rejects invalid prompt %j", async (body) => {
    const res = await request(createApp({ config: baseConfig, provider: makeProvider() }))
      .post("/api/image")
      .send(body);
    expect(res.status).toBe(400);
  });
});

describe("rate limiting", () => {
  it("returns 429 once the per-minute limit is exceeded", async () => {
    const app = createApp({ config: { ...baseConfig, rateLimitPerMinute: 2 }, provider: makeProvider() });
    await request(app).post("/api/image").send({ prompt: "a" });
    await request(app).post("/api/image").send({ prompt: "b" });
    const res = await request(app).post("/api/image").send({ prompt: "c" });
    expect(res.status).toBe(429);
  });

  it("does not limit the health check", async () => {
    const app = createApp({ config: { ...baseConfig, rateLimitPerMinute: 1 }, provider: makeProvider() });
    await request(app).get("/health");
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
  });
});

describe("CORS", () => {
  it("only allows configured origins", async () => {
    const app = createApp({ config: baseConfig, provider: makeProvider() });
    const allowed = await request(app).get("/health").set("Origin", "https://allowed.example");
    const denied = await request(app).get("/health").set("Origin", "https://evil.example");
    expect(allowed.headers["access-control-allow-origin"]).toBe("https://allowed.example");
    expect(denied.headers["access-control-allow-origin"]).toBeUndefined();
  });
});

describe("loadConfig", () => {
  it("applies defaults", () => {
    const config = loadConfig({});
    expect(config.port).toBe(3001);
    expect(config.rateLimitPerMinute).toBe(20);
    expect(config.corsOrigins.length).toBeGreaterThan(0);
  });

  it("parses comma-separated origins and rejects bad numbers", () => {
    expect(loadConfig({ CORS_ORIGINS: "https://a.example, https://b.example" }).corsOrigins).toEqual([
      "https://a.example",
      "https://b.example"
    ]);
    expect(() => loadConfig({ RATE_LIMIT_PER_MINUTE: "lots" })).toThrow();
  });
});
