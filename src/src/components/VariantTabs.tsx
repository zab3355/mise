import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import type { VariantKey } from "../types/recipe";
import { palette } from "../theme";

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
      "& .MuiTabs-indicator": { display: "none" },
      "& .MuiTabs-flexContainer": { gap: 0.75 },
      "& .MuiTab-root": {
        minHeight: 0,
        minWidth: 0,
        px: 2,
        py: 0.9,
        borderRadius: 999,
        border: `1px solid ${palette.line}`,
        color: "text.secondary",
        fontWeight: 500,
        textTransform: "none",
        "&.Mui-selected": { bgcolor: palette.ink, borderColor: palette.ink, color: palette.paper },
      },
    }}
  >
    {variants.map((key) => (
      <Tab key={key} value={key} label={LABELS[key]} disableRipple />
    ))}
  </Tabs>
);
