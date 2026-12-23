import type { FormEvent } from "react";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import InputBase from "@mui/material/InputBase";
import { styled } from "@mui/material/styles";
import { colors, rules } from "../theme";

const Form = styled("form")(({ theme }) => ({
  display: "flex",
  maxWidth: 760,
  border: rules.strong,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: colors.paper,
  transition: "box-shadow .15s",
  "&:focus-within": { boxShadow: `4px 4px 0 ${colors.red}` },
}));

const Input = styled(InputBase)(({ theme }) => ({
  flex: 1,
  padding: theme.spacing(1.25, 2),
  [theme.breakpoints.up("sm")]: { fontSize: "1.1rem" },
}));

const Submit = styled(Button)(({ theme }) => ({
  minWidth: 88,
  borderRadius: 0,
  "&.Mui-disabled": { backgroundColor: colors.surface },
  [theme.breakpoints.up("sm")]: { minWidth: 120 },
}));

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading?: boolean;
}

export const SearchBar = ({ value, onChange, onSubmit, loading = false }: SearchBarProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <Form role="search" onSubmit={handleSubmit}>
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Name a dish: shakshuka, miso salmon, ramen…"
        inputProps={{ "aria-label": "What do you want to cook?", maxLength: 100 }}
      />
      <Submit type="submit" variant="contained" disabled={loading || !value.trim()}>
        {loading ? <CircularProgress size={20} color="inherit" aria-label="Cooking" /> : "Cook"}
      </Submit>
    </Form>
  );
};
