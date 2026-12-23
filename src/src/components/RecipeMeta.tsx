import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import SignalCellularAltIcon from "@mui/icons-material/SignalCellularAlt";
import type { Recipe } from "../types/recipe";

interface RecipeMetaProps {
  recipe: Recipe;
}

const Fact = ({ icon, label }: { icon: ReactNode; label: string }) => (
  <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, color: "text.secondary" }}>
    {icon}
    <Typography variant="body2" component="span" fontWeight={500}>
      {label}
    </Typography>
  </Box>
);

export const RecipeMeta = ({ recipe }: RecipeMetaProps) => (
  <Box>
    <Typography variant="overline" color="primary">
      Tonight&rsquo;s recipe
    </Typography>
    <Typography variant="h2" component="h2" sx={{ mt: 0.5, mb: 1.5 }}>
      {recipe.name}
    </Typography>
    <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560 }}>
      {recipe.description}
    </Typography>
    <Box sx={{ display: "flex", gap: 2.5, mt: 2 }}>
      <Fact icon={<AccessTimeIcon fontSize="small" />} label={`${recipe.cookTimeMinutes} min`} />
      <Fact icon={<SignalCellularAltIcon fontSize="small" />} label={recipe.difficulty} />
    </Box>
  </Box>
);
