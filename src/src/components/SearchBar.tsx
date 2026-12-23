import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import InputBase from "@mui/material/InputBase";
import { palette } from "../theme";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading?: boolean;
}

export const SearchBar = ({ value, onChange, onSubmit, loading }: SearchBarProps) => (
  <Box
    component="form"
    role="search"
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}
    sx={{
      display: "flex",
      alignItems: "stretch",
      border: `2px solid ${palette.ink}`,
      borderRadius: 1,
      bgcolor: palette.paper,
      "&:focus-within": { boxShadow: `4px 4px 0 ${palette.red}` },
      transition: "box-shadow .15s",
    }}
  >
    <InputBase
      fullWidth
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Name a dish: shakshuka, miso salmon, ramen…"
      inputProps={{ "aria-label": "What do you want to cook?", maxLength: 100 }}
      sx={{ px: 2, py: 1.25, fontSize: { xs: "1rem", sm: "1.1rem" } }}
    />
    <Button
      type="submit"
      variant="contained"
      disabled={!value.trim() || loading}
      sx={{ borderRadius: 0, minWidth: { xs: 88, sm: 120 }, "&.Mui-disabled": { bgcolor: palette.surface } }}
    >
      {loading ? <CircularProgress size={20} color="inherit" aria-label="Cooking" /> : "Cook"}
    </Button>
  </Box>
);
