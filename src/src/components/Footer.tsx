import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { rules } from "../theme";
import { Logo } from "./Logo";

const LINKS = [
  { href: "https://github.com/zab3355", label: "GitHub", Icon: GitHubIcon },
  { href: "https://www.linkedin.com/in/zab3355/", label: "LinkedIn", Icon: LinkedInIcon },
  { href: "https://zabrown.com", label: "Portfolio", Icon: LanguageIcon },
];

const Bar = styled("footer")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(2),
  marginTop: theme.spacing(8),
  padding: theme.spacing(3, 0),
  borderTop: rules.heavy,
  [theme.breakpoints.up("md")]: { marginTop: theme.spacing(12) },
}));

const Row = styled("div")(({ theme }) => ({ display: "flex", alignItems: "center", gap: theme.spacing(2) }));

export const Footer = () => (
  <Bar>
    <Row>
      <Logo size={22} />
      <Typography variant="kicker" color="text.muted">
        Built by Zach Brown
      </Typography>
    </Row>
    <nav aria-label="Elsewhere">
      {LINKS.map(({ href, label, Icon }) => (
        <IconButton key={label} component="a" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} color="primary">
          <Icon fontSize="small" />
        </IconButton>
      ))}
    </nav>
  </Bar>
);
