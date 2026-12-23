import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { palette } from "../theme";

export const MIN_SERVINGS = 1;
export const MAX_SERVINGS = 24;

interface ServingsSelectorProps {
  servings: number;
  onChange: (value: number) => void;
}

const stepButton = { border: `1px solid ${palette.line}`, width: 36, height: 36 } as const;

export const ServingsSelector = ({ servings, onChange }: ServingsSelectorProps) => (
  <Box role="group" aria-label="Servings" sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
    <IconButton aria-label="Fewer servings" size="small" sx={stepButton} disabled={servings <= MIN_SERVINGS} onClick={() => onChange(servings - 1)}>
      <RemoveIcon fontSize="small" />
    </IconButton>
    <Typography aria-live="polite" sx={{ minWidth: 92, textAlign: "center", fontWeight: 500 }}>
      {servings} {servings === 1 ? "serving" : "servings"}
    </Typography>
    <IconButton aria-label="More servings" size="small" sx={stepButton} disabled={servings >= MAX_SERVINGS} onClick={() => onChange(servings + 1)}>
      <AddIcon fontSize="small" />
    </IconButton>
  </Box>
);
