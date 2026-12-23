import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import type { VariantKey } from "../types/recipe";
import { kicker, palette } from "../theme";

const LABELS: Record<VariantKey, string> = {
  base: "Classic",
  meat: "With meat",
  vegan: "Vegan",
  glutenFree: "Gluten-free",
};

interface VariantTabsProps {
  variants: VariantKey[];
  selected: VariantKey;
  onChange: (variant: VariantKey) => void;
}

export const VariantTabs = ({ variants, selected, onChange }: VariantTabsProps) => (
  <Tabs
    value={selected}
    onChange={(_, value: VariantKey) => onChange(value)}
    variant="scrollable"
    scrollButtons={false}
    aria-label="Recipe variant"
    sx={{
      minHeight: 0,
      "& .MuiTabs-indicator": { height: 3, bgcolor: palette.red },
      "& .MuiTabs-flexContainer": { gap: 3 },
      "& .MuiTab-root": { ...kicker, fontSize: "0.8rem", minHeight: 0, minWidth: 0, px: 0, py: 1.25, color: palette.muted },
      "& .Mui-selected": { color: `${palette.ink} !important` },
    }}
  >
    {variants.map((key) => (
      <Tab key={key} value={key} label={LABELS[key]} disableRipple />
    ))}
  </Tabs>
);
