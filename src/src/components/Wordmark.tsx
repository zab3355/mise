import Box from "@mui/material/Box";
import { palette, serif } from "../theme";

interface WordmarkProps {
  size?: number;
}

export const Wordmark = ({ size = 32 }: WordmarkProps) => (
  <Box component="span" sx={{ fontFamily: serif, fontSize: size, lineHeight: 1, color: palette.ink, letterSpacing: "-0.01em" }}>
    mise<Box component="span" sx={{ color: palette.terracotta }}>.</Box>
  </Box>
);
