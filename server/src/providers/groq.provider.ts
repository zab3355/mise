import { z } from "zod";
import { Recipe, RecipeRequest, RecipeSchema } from "../recipe.schema";
import { stripJsonFence, extractJsonBlock, normalizeNullsToUndefined } from "../util/json";
import { UserFacingError } from "../errors";
import { RecipeProvider } from "./types";
import { RECIPE_RESPONSE_JSON_SCHEMA } from "./recipe.json-schema";

export const DEFAULT_GROQ_MODEL = "openai/gpt-oss-120b";
const API_URL = "https://api.groq.com/openai/v1/chat/completions";
const REQUEST_TIMEOUT_MS = 60_000;
const MAX_COMPLETION_TOKENS = 4096;
const ATTEMPTS = 2;

const SYSTEM_PROMPT = [
  "You are a chef. Decide whether the request is for a food or drink recipe.",
  "If not, set isRecipe=false, explain why in reason, and set recipe to null.",
  "If it is, set isRecipe=true, give a one-sentence reason, and fill in the recipe.",
  "Ingredient quantities are for ONE serving so they can be scaled; set servings to 1.",
  "variants.base is the standard recipe. Also give a vegan variant unless base is already vegan,",
  "a glutenFree variant unless base is already gluten-free, and a meat variant only when base is vegetarian.",
  "Use null for a variant you skip. Each variant lists its complete ingredient list.",
  "Instructions are short imperative steps numbered from 1 that follow the base variant.",
  "Never state amounts in instruction text, because quantities are scaled separately; refer to ingredients by name.",
  "Use common units: g, kg, ml, l, tsp, tbsp, cup, oz, lb, or a singular count noun such as clove or slice."
].join(" ");

const CombinedSchema = z.object({
  isRecipe: z.boolean(),
  reason: z.string().optional().nullable(),
  recipe: z.unknown().optional()
});

const CompletionSchema = z.object({
  choices: z
    .array(
      z.object({
        message: z.object({ content: z.string().nullable().optional() }),
        finish_reason: z.string().nullable().optional()
      })
    )
    .min(1)
});

type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export type GroqProviderOptions = {
  apiKey?: string;
  model?: string;
  fetchImpl?: typeof fetch;
};

// A reply worth asking for again: malformed JSON, or a generation Groq rejected against the schema.
class RetryableModelOutputError extends Error {}

export class GroqProvider implements RecipeProvider {
  name = "groq";
  private readonly apiKey: string;
  private readonly model: string;
  private readonly fetchImpl: typeof fetch;

  constructor({ apiKey, model, fetchImpl = fetch }: GroqProviderOptions) {
    if (!apiKey) throw new Error("GROQ_API_KEY is required");
    this.apiKey = apiKey;
    this.model = model || DEFAULT_GROQ_MODEL;
    this.fetchImpl = fetchImpl;
  }

  async generateRecipe(request: RecipeRequest): Promise<Recipe> {
    const messages: ChatMessage[] = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: `Recipe: ${request.name}` }
    ];

    const combined = await this.requestCombined(messages);

    const reason = combined.reason?.trim() || "No reason provided.";
    if (!combined.isRecipe) {
      throw new UserFacingError(`Only food or recipe requests are supported. ${reason}`);
    }
    if (!combined.recipe || typeof combined.recipe !== "object") {
      throw new UserFacingError("Recipe generation failed. Try a different prompt.");
    }

    const { servingsSupported: _ignored, ...recipe } = combined.recipe as Record<string, unknown>;
    return RecipeSchema.parse(normalizeNullsToUndefined(recipe));
  }

  // Retries once when the model output is malformed or rejected by the schema; other errors fail fast.
  private async requestCombined(messages: ChatMessage[]): Promise<z.infer<typeof CombinedSchema>> {
    let lastError: Error | undefined;
    for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
      try {
        return parseCombined(await this.chat(messages));
      } catch (error) {
        if (!(error instanceof RetryableModelOutputError)) throw error;
        lastError = error;
      }
    }
    throw new Error(`Groq returned an invalid recipe: ${lastError?.message ?? "unknown error"}`);
  }

  private async chat(messages: ChatMessage[]): Promise<string> {
    const response = await this.fetchImpl(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: this.model,
        messages,
        temperature: 0.1,
        max_completion_tokens: MAX_COMPLETION_TOKENS,
        reasoning_effort: "low",
        response_format: {
          type: "json_schema",
          json_schema: { name: "recipe_response", strict: true, schema: RECIPE_RESPONSE_JSON_SCHEMA }
        }
      }),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });

    if (response.status === 429) {
      throw new UserFacingError("The recipe service is busy. Please try again in a minute.", 503);
    }
    if (!response.ok) {
      const detail = (await response.text()).slice(0, 500);
      if (response.status === 400 && detail.includes("json_validate_failed")) {
        throw new RetryableModelOutputError("Generation did not match the schema");
      }
      throw new Error(`Groq API error (${response.status}) for model ${this.model}: ${detail}`);
    }

    const completion = CompletionSchema.parse(await response.json());
    const [choice] = completion.choices;
    if (choice.finish_reason === "length") {
      throw new Error(`Groq reply was truncated at ${MAX_COMPLETION_TOKENS} tokens`);
    }
    return choice.message.content ?? "";
  }
}

const parseCombined = (content: string) => {
  const jsonBlock = extractJsonBlock(stripJsonFence(content));
  if (!jsonBlock) {
    throw new RetryableModelOutputError("No JSON found in model output");
  }
  try {
    return CombinedSchema.parse(normalizeNullsToUndefined(JSON.parse(jsonBlock)));
  } catch (error) {
    throw new RetryableModelOutputError(error instanceof Error ? error.message : String(error));
  }
};
