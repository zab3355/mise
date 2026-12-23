import type { Ingredient, Recipe, VariantKey } from "../types/recipe";
import { scaleIngredients } from "./quantity";

export const DEFAULT_SERVINGS = 4;
export const MIN_SERVINGS = 1;
export const MAX_SERVINGS = 24;

const VARIANT_ORDER: readonly VariantKey[] = ["base", "meat", "vegan", "glutenFree"];

export const availableVariants = (recipe: Recipe): VariantKey[] =>
  VARIANT_ORDER.filter((key) => Boolean(recipe.variants[key]));

/** The variant's ingredients (falling back to the base recipe), scaled to the requested servings. */
export function variantIngredients(recipe: Recipe, variant: VariantKey, servings: number): Ingredient[] {
  const ingredients = recipe.variants[variant]?.ingredients ?? recipe.variants.base.ingredients;
  return scaleIngredients(ingredients, recipe.servings ?? 1, servings);
}

/** Formats 3 as "03". */
export const twoDigits = (value: number) => String(value).padStart(2, "0");
