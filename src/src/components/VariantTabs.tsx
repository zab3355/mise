import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import type { VariantKey } from "../types/recipe";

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
  >
    {variants.map((key) => (
      <Tab key={key} value={key} label={LABELS[key]} />
    ))}
  </Tabs>
);
