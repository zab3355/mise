import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { kicker, palette } from "../theme";
import { Logo } from "./Logo";

const LINKS = [
  { href: "https://github.com/zab3355", label: "GitHub", icon: <GitHubIcon fontSize="small" /> },
  { href: "https://www.linkedin.com/in/zab3355/", label: "LinkedIn", icon: <LinkedInIcon fontSize="small" /> },
  { href: "https://zabrown.com", label: "Portfolio", icon: <LanguageIcon fontSize="small" /> },
];

export const Footer = () => (
  <Box
    component="footer"
    sx={{ mt: { xs: 8, md: 12 }, py: 3, borderTop: `4px solid ${palette.ink}`, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2 }}
  >
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      <Logo size={22} />
      <Typography sx={{ ...kicker, color: palette.muted }}>Built by Zach Brown</Typography>
    </Box>
    <Box sx={{ display: "flex", gap: 0.5 }}>
      {LINKS.map((link) => (
        <IconButton key={link.label} component="a" href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} sx={{ color: palette.ink }}>
          {link.icon}
        </IconButton>
      ))}
    </Box>
  </Box>
);
