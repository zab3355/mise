import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { MAX_SERVINGS, MIN_SERVINGS } from "../lib/recipe";
import { colors, rules } from "../theme";

const Group = styled("div")(({ theme }) => ({ display: "inline-flex", alignItems: "center", gap: theme.spacing(1.5) }));

const StepButton = styled(IconButton)(({ theme }) => ({
  width: 34,
  height: 34,
  borderRadius: theme.shape.borderRadius,
  border: rules.strong,
  color: colors.ink,
}));

const Count = styled("span")({ minWidth: 96, textAlign: "center", fontWeight: 600 });

interface ServingsSelectorProps {
  servings: number;
  onChange: (value: number) => void;
}

export const ServingsSelector = ({ servings, onChange }: ServingsSelectorProps) => (
  <Group role="group" aria-label="Servings">
    <StepButton aria-label="Fewer servings" size="small" disabled={servings <= MIN_SERVINGS} onClick={() => onChange(servings - 1)}>
      <RemoveIcon fontSize="small" />
    </StepButton>
    <Count aria-live="polite">
      {servings} {servings === 1 ? "serving" : "servings"}
    </Count>
    <StepButton aria-label="More servings" size="small" disabled={servings >= MAX_SERVINGS} onClick={() => onChange(servings + 1)}>
      <AddIcon fontSize="small" />
    </StepButton>
  </Group>
);
