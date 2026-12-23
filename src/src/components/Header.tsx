import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { palette } from "../theme";
import { Logo } from "./Logo";

interface HeaderProps {
  onAbout: () => void;
}

export const Header = ({ onAbout }: HeaderProps) => (
  <Box
    component="header"
    sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", py: { xs: 2, md: 2.5 }, borderBottom: `4px solid ${palette.ink}` }}
  >
    <Logo size={30} />
    <Button color="inherit" onClick={onAbout} sx={{ px: 1 }}>
      About
    </Button>
  </Box>
);
