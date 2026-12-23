import { useCallback, useEffect, useRef, useState } from "react";
import { fetchRecipe } from "../api/client";
import type { Recipe } from "../types/recipe";

interface RecipeState {
  recipe: Recipe | null;
  /** Increments with each loaded recipe, so views can reset per-recipe state. */
  recipeId: number;
  loading: boolean;
  error: string | null;
}

const INITIAL_STATE: RecipeState = { recipe: null, recipeId: 0, loading: false, error: null };

/** Loads recipes, cancelling any request a newer one supersedes. */
export function useRecipe() {
  const [state, setState] = useState(INITIAL_STATE);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const load = useCallback(async (name: string, servings: number) => {
    const dish = name.trim();
    if (!dish) {
      setState((current) => ({ ...current, error: "Please enter a dish to cook." }));
      return;
    }

    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setState((current) => ({ ...current, loading: true, error: null }));

    try {
      const { data } = await fetchRecipe(dish, servings, controller.signal);
      if (controller.signal.aborted) return;
      setState((current) => ({ recipe: data, recipeId: current.recipeId + 1, loading: false, error: null }));
    } catch (error) {
      if (controller.signal.aborted) return;
      const message = error instanceof Error ? error.message : "Unable to generate the recipe.";
      setState((current) => ({ ...current, loading: false, error: message }));
    }
  }, []);

  return { ...state, load };
}
