import type { Ingredient } from "../types/recipe";

const METRIC_UNITS = new Set(["g", "kg", "mg", "ml", "l"]);
const INVARIANT_UNITS = new Set([...METRIC_UNITS, "tsp", "tbsp", "oz", "lb", "lbs", "fl oz", "qt", "pt"]);
const COUNT_UNITS = new Set(["count", "counts", "each", "ea", "whole", "unit", "units", "item", "items"]);
const IRREGULAR_PLURALS: Record<string, string> = { leaf: "leaves", loaf: "loaves", half: "halves" };

const FRACTIONS: ReadonlyArray<[number, string]> = [
  [0, ""],
  [1 / 8, "⅛"],
  [1 / 4, "¼"],
  [1 / 3, "⅓"],
  [1 / 2, "½"],
  [2 / 3, "⅔"],
  [3 / 4, "¾"],
  [1, ""],
];

const trimDecimals = (value: number, digits: number) => String(Number(value.toFixed(digits)));

function formatMetric(quantity: number): string {
  return quantity >= 10 ? String(Math.round(quantity)) : trimDecimals(quantity, quantity >= 1 ? 1 : 2);
}

function formatKitchen(quantity: number): string {
  if (quantity >= 10) return String(Math.round(quantity));

  let whole = Math.floor(quantity);
  const remainder = quantity - whole;
  let [value, glyph] = FRACTIONS.reduce((best, candidate) =>
    Math.abs(candidate[0] - remainder) < Math.abs(best[0] - remainder) ? candidate : best,
  );
  if (value === 1) whole += 1;
  if (whole === 0 && value === 0) [value, glyph] = FRACTIONS[1];

  if (!glyph) return String(whole);
  return whole > 0 ? `${whole} ${glyph}` : glyph;
}

function pluralize(unit: string): string {
  if (IRREGULAR_PLURALS[unit]) return IRREGULAR_PLURALS[unit];
  if (/(s|x|ch|sh)$/.test(unit)) return unit.endsWith("s") ? unit : `${unit}es`;
  if (/[^aeiou]y$/.test(unit)) return `${unit.slice(0, -1)}ies`;
  return `${unit}s`;
}

export function formatAmount(quantity: number, unit: string): string {
  const normalizedUnit = unit.trim();
  const key = normalizedUnit.toLowerCase();

  if (!normalizedUnit || COUNT_UNITS.has(key)) return formatKitchen(quantity);
  if (METRIC_UNITS.has(key)) return `${formatMetric(quantity)} ${normalizedUnit}`;

  const amount = formatKitchen(quantity);
  const isPlural = Number.parseFloat(amount) > 1 || /^\d+ /.test(amount);
  const label = isPlural && !INVARIANT_UNITS.has(key) ? pluralize(normalizedUnit) : normalizedUnit;
  return `${amount} ${label}`;
}

export function scaleIngredients(ingredients: Ingredient[], fromServings: number, toServings: number): Ingredient[] {
  const base = fromServings > 0 ? fromServings : 1;
  const factor = toServings / base;
  return ingredients.map((ingredient) => ({ ...ingredient, quantity: ingredient.quantity * factor }));
}
