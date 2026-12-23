import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { palette } from "../theme";
import { Wordmark } from "./Wordmark";

const LINKS = [
  { href: "https://github.com/zab3355", label: "GitHub", icon: <GitHubIcon fontSize="small" /> },
  { href: "https://www.linkedin.com/in/zab3355/", label: "LinkedIn", icon: <LinkedInIcon fontSize="small" /> },
  { href: "https://zabrown.com", label: "Portfolio", icon: <LanguageIcon fontSize="small" /> },
];

export const Footer = () => (
  <Box
    component="footer"
    sx={{
      mt: { xs: 8, md: 12 },
      py: 4,
      borderTop: `1px solid ${palette.line}`,
      display: "flex",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 2,
    }}
  >
    <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5 }}>
      <Wordmark size={24} />
      <Typography variant="body2" color="text.secondary">
        Built by Zach Brown
      </Typography>
    </Box>
    <Box sx={{ display: "flex", gap: 0.5 }}>
      {LINKS.map((link) => (
        <IconButton key={link.label} component="a" href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} sx={{ color: "text.secondary" }}>
          {link.icon}
        </IconButton>
      ))}
    </Box>
  </Box>
);
