import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Recipe } from "../types/recipe";
import { palette, serif } from "../theme";

interface InstructionsProps {
  steps: Recipe["instructions"];
}

export const Instructions = ({ steps }: InstructionsProps) => (
  <Box component="ol" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gap: { xs: 2.5, md: 3 } }}>
    {steps.map((step) => (
      <Box component="li" key={step.step} sx={{ display: "grid", gridTemplateColumns: "56px 1fr", alignItems: "baseline" }}>
        <Typography component="span" aria-hidden sx={{ fontFamily: serif, fontSize: "2.4rem", lineHeight: 1, color: palette.terracotta }}>
          {String(step.step).padStart(2, "0")}
        </Typography>
        <Typography sx={{ fontSize: "1.05rem", lineHeight: 1.7 }}>{step.text}</Typography>
      </Box>
    ))}
  </Box>
);
