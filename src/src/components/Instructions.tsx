import { styled } from "@mui/material/styles";
import { twoDigits } from "../lib/recipe";
import { colors } from "../theme";
import type { Recipe } from "../types/recipe";
import { RuledList } from "./RuledList";

const StepNumber = styled("span")(({ theme }) => ({
  ...theme.typography.display,
  fontSize: "2.2rem",
  lineHeight: 0.9,
  color: colors.red,
  [theme.breakpoints.up("md")]: { fontSize: "2.8rem" },
}));

const StepText = styled("p")({ margin: 0, fontSize: "1.05rem" });

interface InstructionsProps {
  steps: Recipe["instructions"];
}

export const Instructions = ({ steps }: InstructionsProps) => (
  <RuledList as="ol" markerWidth={64} rowSpacing={2.5}>
    {steps.map((step) => (
      <li key={step.step}>
        <StepNumber aria-hidden="true">{twoDigits(step.step)}</StepNumber>
        <StepText>{step.text}</StepText>
      </li>
    ))}
  </RuledList>
);
