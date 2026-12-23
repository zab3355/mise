import { describe, expect, it } from "vitest";
import { formatAmount, scaleIngredients } from "./quantity";

describe("formatAmount", () => {
  it.each([
    [2, "cup", "2 cups"],
    [0.5, "cup", "½ cup"],
    [1.25, "tsp", "1 ¼ tsp"],
    [0.2, "tsp", "¼ tsp"],
    [0.34, "cup", "⅓ cup"],
    [0.66, "tbsp", "⅔ tbsp"],
    [0.01, "tsp", "⅛ tsp"],
    [4, "piece", "4 pieces"],
    [1, "clove", "1 clove"],
    [3, "pinch", "3 pinches"],
    [2, "leaf", "2 leaves"],
    [112.5, "g", "113 g"],
    [7.25, "g", "7.3 g"],
    [1.5, "kg", "1.5 kg"],
    [250, "ml", "250 ml"],
    [12.4, "", "12"],
    [3, "", "3"],
    [2, "oz", "2 oz"],
  ])("formats %s %s as %s", (quantity, unit, expected) => {
    expect(formatAmount(quantity, unit)).toBe(expected);
  });

  it.each(["count", "each", "whole", "unit"])("drops the placeholder unit %s", (unit) => {
    expect(formatAmount(16, unit)).toBe("16");
  });

  it("keeps plural units the model already returned", () => {
    expect(formatAmount(3, "cloves")).toBe("3 cloves");
  });
});

describe("scaleIngredients", () => {
  it("scales quantities from the recipe's servings to the requested servings", () => {
    const scaled = scaleIngredients([{ name: "rice", quantity: 0.5, unit: "cup" }], 2, 6);
    expect(scaled).toEqual([{ name: "rice", quantity: 1.5, unit: "cup" }]);
  });

  it("treats a missing or invalid base serving count as one", () => {
    expect(scaleIngredients([{ name: "egg", quantity: 1, unit: "" }], 0, 4)[0].quantity).toBe(4);
  });
});
