import { Router } from "express";
import { UserFacingError } from "../errors";
import { RecipeProvider } from "../providers/types";
import { normalizeRecipeName, Recipe, RecipeRequestSchema, scaleRecipeForServings } from "../recipe.schema";
import { TTLCache } from "../util/cache";

const GENERIC_ERROR = "Could not generate that recipe. Please try again.";

export const createRecipeRouter = (provider: RecipeProvider, cache: TTLCache<Recipe>) => {
  const router = Router();

  router.post("/", async (req, res) => {
    const parsed = RecipeRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid request", details: parsed.error.flatten() });
    }

    const { name, servings } = parsed.data;
    const cacheKey = `${provider.name}:${normalizeRecipeName(name)}`;

    try {
      const { value: recipe, fromCache } = await cache.getOrSet(cacheKey, () =>
        provider.generateRecipe({ name, servings })
      );
      return res.json({
        data: scaleRecipeForServings(recipe, servings ?? 1),
        meta: { provider: provider.name, cached: fromCache, servings }
      });
    } catch (error) {
      if (error instanceof UserFacingError) {
        return res.status(error.status).json({ error: error.message });
      }
      console.error("Recipe generation error:", error);
      return res.status(500).json({ error: GENERIC_ERROR });
    }
  });

  return router;
};
