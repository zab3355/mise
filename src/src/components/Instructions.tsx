import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Recipe } from "../types/recipe";
import { condensed, palette } from "../theme";

interface InstructionsProps {
  steps: Recipe["instructions"];
}

export const Instructions = ({ steps }: InstructionsProps) => (
  <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, borderTop: `2px solid ${palette.ink}` }}>
    {steps.map((step) => (
      <Box
        component="li"
        key={step.step}
        sx={{ display: "grid", gridTemplateColumns: { xs: "52px 1fr", md: "72px 1fr" }, gap: 1, py: 2.5, borderBottom: `1px solid ${palette.line}` }}
      >
        <Typography component="span" aria-hidden sx={{ ...condensed, fontSize: { xs: "2.2rem", md: "2.8rem" }, lineHeight: 0.9, color: palette.red }}>
          {String(step.step).padStart(2, "0")}
        </Typography>
        <Typography sx={{ fontSize: "1.05rem", lineHeight: 1.65 }}>{step.text}</Typography>
      </Box>
    ))}
  </Box>
);
