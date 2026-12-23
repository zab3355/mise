import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { RecipeGrid } from "./RecipeGrid";

const LINE_COUNT = 6;

export const RecipeSkeleton = () => (
  <RecipeGrid aria-busy="true">
    <Skeleton variant="rectangular" sx={{ aspectRatio: "4 / 5", height: "auto" }} />
    <div>
      <Typography variant="kicker" color="secondary" sx={{ mb: 2 }}>
        Prepping your mise en place&hellip;
      </Typography>
      <Skeleton width="80%" height={90} />
      <Skeleton width="90%" />
      <Skeleton width="60%" sx={{ mb: 4 }} />
      {Array.from({ length: LINE_COUNT }, (_, index) => (
        <Skeleton key={index} height={44} />
      ))}
    </div>
  </RecipeGrid>
);
