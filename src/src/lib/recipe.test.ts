import { describe, expect, it } from "vitest";
import type { Recipe } from "../types/recipe";
import { availableVariants, twoDigits, variantIngredients } from "./recipe";

const recipe: Recipe = {
  name: "Dal",
  description: "",
  cookTimeMinutes: 30,
  difficulty: "Easy",
  servings: 2,
  variants: {
    vegan: { ingredients: [{ name: "lentils", quantity: 1, unit: "cup" }] },
    base: { ingredients: [{ name: "ghee", quantity: 1, unit: "tbsp" }] },
  },
  instructions: [],
  image: { alt: "", prompt: "" },
};

describe("recipe helpers", () => {
  it("lists available variants in display order", () => {
    expect(availableVariants(recipe)).toEqual(["base", "vegan"]);
  });

  it("scales the selected variant and falls back to the base recipe", () => {
    expect(variantIngredients(recipe, "vegan", 4)[0]).toMatchObject({ name: "lentils", quantity: 2 });
    expect(variantIngredients(recipe, "meat", 2)[0]).toMatchObject({ name: "ghee", quantity: 1 });
  });

  it("pads numbers to two digits", () => {
    expect(twoDigits(3)).toBe("03");
    expect(twoDigits(12)).toBe("12");
  });
});
