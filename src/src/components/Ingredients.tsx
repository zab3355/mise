import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { formatAmount } from "../lib/quantity";
import type { Ingredient } from "../types/recipe";
import { palette } from "../theme";

interface IngredientsProps {
  ingredients: Ingredient[];
}

export const Ingredients = ({ ingredients }: IngredientsProps) => (
  <Box component="ul" aria-label="Ingredients" sx={{ listStyle: "none", m: 0, p: 0, borderTop: `2px solid ${palette.ink}` }}>
    {ingredients.map((ingredient, index) => (
      <Box
        component="li"
        key={`${index}-${ingredient.name}`}
        sx={{ display: "flex", alignItems: "baseline", gap: 2, py: 1.4, borderBottom: `1px solid ${palette.line}` }}
      >
        <Typography component="span" sx={{ width: 96, flexShrink: 0, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
          {formatAmount(ingredient.quantity, ingredient.unit)}
        </Typography>
        <Typography component="span" sx={{ flex: 1, "&::first-letter": { textTransform: "uppercase" } }}>
          {ingredient.name}
        </Typography>
      </Box>
    ))}
  </Box>
);
