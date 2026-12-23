import { describe, expect, it, vi } from "vitest";
import { DEFAULT_GROQ_MODEL, GroqProvider } from "../src/providers/groq.provider";
import { UserFacingError } from "../src/errors";

const recipe = {
  name: "Toast",
  description: "Crisp bread.",
  cookTimeMinutes: 5,
  difficulty: "Easy",
  servings: 1,
  variants: { base: { ingredients: [{ name: "bread", quantity: 1, unit: "slice" }] } },
  instructions: [{ step: 1, text: "Toast the bread." }],
  image: { alt: "Toast", prompt: "toast" }
};

const completion = (content: string, finishReason = "stop") =>
  new Response(JSON.stringify({ choices: [{ message: { content }, finish_reason: finishReason }] }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });

const providerWith = (fetchImpl: typeof fetch, model?: string) =>
  new GroqProvider({ apiKey: "test-key", model, fetchImpl });

describe("GroqProvider", () => {
  it("requests JSON output with room for a full recipe from a supported default model", async () => {
    const fetchImpl = vi.fn(async () => completion(JSON.stringify({ isRecipe: true, recipe })));
    await providerWith(fetchImpl as unknown as typeof fetch).generateRecipe({ name: "toast" });

    const body = JSON.parse((fetchImpl.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(body.model).toBe(DEFAULT_GROQ_MODEL);
    expect(DEFAULT_GROQ_MODEL).not.toBe("llama-3.1-8b-instant");
    expect(body.response_format.type).toBe("json_schema");
    expect(body.response_format.json_schema.strict).toBe(true);
    expect(body.response_format.json_schema.schema.required).toEqual(["isRecipe", "reason", "recipe"]);
    expect(body.max_completion_tokens).toBeGreaterThanOrEqual(4096);
    expect(body.reasoning_effort).toBe("low");
    expect(body.max_tokens).toBeUndefined();
  });

  it("uses the configured model", async () => {
    const fetchImpl = vi.fn(async () => completion(JSON.stringify({ isRecipe: true, recipe })));
    await providerWith(fetchImpl as unknown as typeof fetch, "openai/gpt-oss-120b").generateRecipe({ name: "toast" });

    const body = JSON.parse((fetchImpl.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(body.model).toBe("openai/gpt-oss-120b");
  });

  it("returns a validated recipe", async () => {
    const fetchImpl = vi.fn(async () => completion(JSON.stringify({ isRecipe: true, recipe })));
    const result = await providerWith(fetchImpl as unknown as typeof fetch).generateRecipe({ name: "toast" });
    expect(result.name).toBe("Toast");
    expect(result.variants.base.ingredients).toHaveLength(1);
  });

  it("reports a truncated reply instead of a JSON parse error", async () => {
    const fetchImpl = vi.fn(async () => completion('{"isRecipe": true, "recipe": {"name": "To', "length"));
    await expect(providerWith(fetchImpl as unknown as typeof fetch).generateRecipe({ name: "toast" }))
      .rejects.toThrow(/truncated/i);
  });

  it("surfaces the Groq status when the model is unavailable", async () => {
    const fetchImpl = vi.fn(async () => new Response('{"error":{"code":"model_not_found"}}', { status: 404 }));
    await expect(providerWith(fetchImpl as unknown as typeof fetch).generateRecipe({ name: "toast" }))
      .rejects.toThrow(/404/);
  });

  it("retries once when Groq rejects a generation that misses the schema", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(
        new Response('{"error":{"code":"json_validate_failed","message":"Generated JSON does not match the expected schema."}}', { status: 400 })
      )
      .mockResolvedValueOnce(completion(JSON.stringify({ isRecipe: true, reason: "Food.", recipe })));
    const result = await providerWith(fetchImpl as unknown as typeof fetch).generateRecipe({ name: "toast" });
    expect(result.name).toBe("Toast");
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it("tells the user to retry when Groq is rate limited", async () => {
    const fetchImpl = vi.fn(async () => new Response('{"error":{"code":"rate_limit_exceeded"}}', { status: 429 }));
    const error = await providerWith(fetchImpl as unknown as typeof fetch)
      .generateRecipe({ name: "toast" })
      .catch((e: unknown) => e);
    expect(error).toBeInstanceOf(UserFacingError);
    expect((error as UserFacingError).status).toBe(503);
  });

  it("drops variants the model returns as null", async () => {
    const withNulls = { ...recipe, variants: { ...recipe.variants, meat: null, vegan: null, glutenFree: null } };
    const fetchImpl = vi.fn(async () => completion(JSON.stringify({ isRecipe: true, reason: "Food.", recipe: withNulls })));
    const result = await providerWith(fetchImpl as unknown as typeof fetch).generateRecipe({ name: "toast" });
    expect(Object.keys(result.variants)).toEqual(["base"]);
  });

  it("rejects non-food requests with a user-facing message", async () => {
    const fetchImpl = vi.fn(async () => completion(JSON.stringify({ isRecipe: false, reason: "Not food." })));
    await expect(providerWith(fetchImpl as unknown as typeof fetch).generateRecipe({ name: "a car" }))
      .rejects.toBeInstanceOf(UserFacingError);
  });
});
