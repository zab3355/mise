import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Recipe } from "../types/recipe";
import { kicker, palette } from "../theme";

interface RecipeMetaProps {
  recipe: Recipe;
}

export const RecipeMeta = ({ recipe }: RecipeMetaProps) => (
  <Box>
    <Typography component="p" sx={{ ...kicker, color: palette.red }}>
      Tonight&rsquo;s recipe
    </Typography>
    <Typography variant="h2" component="h2" sx={{ mt: 1, mb: 2 }}>
      {recipe.name}
    </Typography>
    <Typography sx={{ fontSize: "1.15rem", lineHeight: 1.55, color: "text.secondary", maxWidth: 580 }}>{recipe.description}</Typography>
    <Box component="dl" sx={{ display: "flex", gap: 4, m: 0, mt: 3 }}>
      {[
        ["Time", `${recipe.cookTimeMinutes} min`],
        ["Level", recipe.difficulty],
      ].map(([term, value]) => (
        <Box key={term}>
          <Typography component="dt" sx={{ ...kicker, color: palette.muted }}>
            {term}
          </Typography>
          <Typography component="dd" sx={{ m: 0, fontWeight: 600 }}>
            {value}
          </Typography>
        </Box>
      ))}
    </Box>
  </Box>
);
