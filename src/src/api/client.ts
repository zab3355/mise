import { RecipeResponseSchema, type RecipeResponse } from "../types/recipe";
import { postJson, stringField } from "./http";

export async function fetchRecipe(name: string, servings: number, signal?: AbortSignal): Promise<RecipeResponse> {
  const { ok, status, body } = await postJson("/api/recipe", { name, servings }, signal);
  if (!ok) throw new Error(stringField(body, "error") ?? `Request failed (${status})`);

  const parsed = RecipeResponseSchema.safeParse(body);
  if (!parsed.success) {
    console.error("Recipe response failed validation", parsed.error.issues);
    throw new Error("The recipe came back in an unexpected format. Please try again.");
  }
  return parsed.data;
}
