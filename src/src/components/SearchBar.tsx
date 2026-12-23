import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import { alpha } from "@mui/material/styles";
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
      alignItems: "center",
      gap: 1,
      p: 0.75,
      pl: 2.5,
      bgcolor: palette.card,
      border: `1px solid ${palette.line}`,
      borderRadius: 999,
      boxShadow: `0 1px 0 ${alpha(palette.ink, 0.04)}, 0 18px 40px -24px ${alpha(palette.ink, 0.35)}`,
      transition: "border-color .2s, box-shadow .2s",
      "&:focus-within": {
        borderColor: alpha(palette.terracotta, 0.6),
        boxShadow: `0 0 0 4px ${alpha(palette.terracotta, 0.12)}, 0 18px 40px -24px ${alpha(palette.ink, 0.35)}`,
      },
    }}
  >
    <SearchIcon sx={{ color: palette.muted }} aria-hidden />
    <InputBase
      fullWidth
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Shakshuka, miso salmon, a rainy-day soup…"
      inputProps={{ "aria-label": "What do you want to cook?", maxLength: 100 }}
      sx={{ fontSize: { xs: "1rem", sm: "1.1rem" }, py: 0.75 }}
    />
    <Button
      type="submit"
      variant="contained"
      disabled={!value.trim() || loading}
      sx={{ minWidth: { xs: 84, sm: 112 }, height: 46, flexShrink: 0 }}
    >
      {loading ? <CircularProgress size={20} color="inherit" aria-label="Cooking" /> : "Cook"}
    </Button>
  </Box>
);
