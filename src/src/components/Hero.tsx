import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { colors } from "../theme";

const Accent = styled("span")({ color: colors.red });

export const Hero = () => (
  <>
    <Typography variant="h1">
      What are we <Accent>cooking</Accent> tonight?
    </Typography>
    <Typography variant="subtitle1" color="text.secondary" sx={{ maxWidth: 560 }}>
      Name any dish. Get the full recipe, vegan and gluten-free swaps, and quantities that scale to your table.
    </Typography>
  </>
);
