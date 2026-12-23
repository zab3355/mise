import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";

interface ExamplesProps {
  examples: string[];
  onSelect: (example: string) => void;
  disabled?: boolean;
}

export const Examples = ({ examples, onSelect, disabled }: ExamplesProps) => (
  <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
    <Typography variant="body2" color="text.secondary" sx={{ mr: 0.5 }}>
      Try
    </Typography>
    {examples.map((example) => (
      <Chip key={example} label={example} variant="outlined" clickable disabled={disabled} onClick={() => onSelect(example)} />
    ))}
  </Box>
);
