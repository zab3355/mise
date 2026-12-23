import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { rules } from "../theme";
import { Logo } from "./Logo";

const Bar = styled("header")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(2, 0),
  borderBottom: rules.heavy,
  [theme.breakpoints.up("md")]: { padding: theme.spacing(2.5, 0) },
}));

interface HeaderProps {
  onAbout: () => void;
}

export const Header = ({ onAbout }: HeaderProps) => (
  <Bar>
    <Logo size={30} />
    <Button color="inherit" onClick={onAbout} sx={{ px: 1 }}>
      About
    </Button>
  </Bar>
);
