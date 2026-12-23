// JSON Schema sent to Groq's strict structured-output mode. Strict mode requires every
// property to be listed in `required` and `additionalProperties: false`, so optional
// fields are expressed as nullable and stripped before Zod validation.

const ingredient = {
  type: "object",
  additionalProperties: false,
  required: ["name", "quantity", "unit"],
  properties: {
    name: { type: "string" },
    quantity: { type: "number" },
    unit: { type: "string" }
  }
} as const;

const variant = {
  type: "object",
  additionalProperties: false,
  required: ["ingredients"],
  properties: {
    ingredients: { type: "array", items: ingredient }
  }
} as const;

const optionalVariant = { anyOf: [variant, { type: "null" }] } as const;

const recipe = {
  type: "object",
  additionalProperties: false,
  required: ["name", "description", "cookTimeMinutes", "difficulty", "servings", "variants", "instructions", "image"],
  properties: {
    name: { type: "string" },
    description: { type: "string" },
    cookTimeMinutes: { type: "integer" },
    difficulty: { type: "string", enum: ["Easy", "Medium", "Hard"] },
    servings: { type: "integer" },
    variants: {
      type: "object",
      additionalProperties: false,
      required: ["base", "meat", "vegan", "glutenFree"],
      properties: {
        base: variant,
        meat: optionalVariant,
        vegan: optionalVariant,
        glutenFree: optionalVariant
      }
    },
    instructions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["step", "text"],
        properties: {
          step: { type: "integer" },
          text: { type: "string" }
        }
      }
    },
    image: {
      type: "object",
      additionalProperties: false,
      required: ["alt", "prompt"],
      properties: {
        alt: { type: "string" },
        prompt: { type: "string" }
      }
    }
  }
} as const;

export const RECIPE_RESPONSE_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["isRecipe", "reason", "recipe"],
  properties: {
    isRecipe: { type: "boolean" },
    reason: { type: "string" },
    recipe: { anyOf: [recipe, { type: "null" }] }
  }
} as const;
