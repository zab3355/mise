import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { colors } from "../theme";
import type { Recipe } from "../types/recipe";

const Stats = styled("dl")(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(4),
  margin: theme.spacing(3, 0, 0),
  "& dt": { ...theme.typography.kicker, color: colors.muted },
  "& dd": { margin: 0, fontWeight: 600 },
}));

interface RecipeMetaProps {
  recipe: Recipe;
}

export const RecipeMeta = ({ recipe }: RecipeMetaProps) => (
  <header>
    <Typography variant="kicker" color="secondary">
      Tonight&rsquo;s recipe
    </Typography>
    <Typography variant="h2" sx={{ mt: 1, mb: 2 }}>
      {recipe.name}
    </Typography>
    <Typography variant="subtitle1" color="text.secondary" sx={{ maxWidth: 580 }}>
      {recipe.description}
    </Typography>
    <Stats>
      <div>
        <dt>Time</dt>
        <dd>{recipe.cookTimeMinutes} min</dd>
      </div>
      <div>
        <dt>Level</dt>
        <dd>{recipe.difficulty}</dd>
      </div>
    </Stats>
  </header>
);
