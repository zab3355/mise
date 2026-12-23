import { styled } from "@mui/material/styles";

/** Photo column beside the recipe on desktop; stacked on mobile. */
export const RecipeGrid = styled("div")(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(4),
  alignItems: "start",
  [theme.breakpoints.up("md")]: { gridTemplateColumns: "5fr 7fr", gap: theme.spacing(7) },
}));
