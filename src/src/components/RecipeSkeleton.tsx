import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { kicker, palette } from "../theme";

export const RecipeSkeleton = () => (
  <Box aria-busy="true" sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "5fr 7fr" }, gap: { xs: 4, md: 7 } }}>
    <Skeleton variant="rectangular" sx={{ aspectRatio: "4 / 5", transform: "none" }} />
    <Box>
      <Typography sx={{ ...kicker, color: palette.red, mb: 2 }}>Prepping your mise en place&hellip;</Typography>
      <Skeleton width="80%" height={90} />
      <Skeleton width="90%" />
      <Skeleton width="60%" sx={{ mb: 4 }} />
      {Array.from({ length: 6 }, (_, i) => (
        <Skeleton key={i} height={44} />
      ))}
    </Box>
  </Box>
);
