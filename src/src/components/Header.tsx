import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { Wordmark } from "./Wordmark";

interface HeaderProps {
  onAbout: () => void;
}

export const Header = ({ onAbout }: HeaderProps) => (
  <Box component="header" sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", py: { xs: 2.5, md: 3.5 } }}>
    <Wordmark size={34} />
    <Button color="inherit" onClick={onAbout} sx={{ color: "text.secondary", fontWeight: 500 }}>
      About
    </Button>
  </Box>
);
