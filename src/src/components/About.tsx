import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import { LogoMark } from "./Logo";

const STACK = ["React 19", "TypeScript", "Material UI", "Express", "Groq", "Unsplash", "Zod", "Vite"];

const CloseButton = styled(IconButton)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(1.5),
  right: theme.spacing(1.5),
  color: theme.palette.text.secondary,
}));

const Content = styled(DialogContent)(({ theme }) => ({
  padding: theme.spacing(5, 3),
  [theme.breakpoints.up("sm")]: { padding: theme.spacing(5) },
}));

const Title = styled(Typography)(({ theme }) => ({
  margin: theme.spacing(2.5, 0, 2),
  fontSize: "2.8rem",
})) as typeof Typography;

const Stack = styled("ul")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: theme.spacing(1),
  margin: theme.spacing(3, 0),
  padding: 0,
  listStyle: "none",
}));

const ExternalLink = ({ href, children }: { href: string; children: string }) => (
  <Link href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </Link>
);

interface AboutProps {
  open: boolean;
  onClose: () => void;
}

export const About = ({ open, onClose }: AboutProps) => (
  <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth aria-labelledby="about-title">
    <CloseButton onClick={onClose} aria-label="Close">
      <CloseIcon />
    </CloseButton>
    <Content>
      <LogoMark size={44} />
      <Title id="about-title" variant="display" component="h2">
        About mise
      </Title>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        The name comes from <em>mise en place</em>: having every ingredient prepped and ready before you cook. Name any dish
        and mise writes the recipe, with vegan, gluten-free and meat variants where they make sense. Change the servings and
        every quantity rescales.
      </Typography>
      <Typography color="text.secondary">
        Recipes are generated with <ExternalLink href="https://groq.com">Groq</ExternalLink> and validated end to end;
        photos come from Unsplash.
      </Typography>
      <Stack>
        {STACK.map((tech) => (
          <li key={tech}>
            <Chip label={tech} size="small" variant="outlined" />
          </li>
        ))}
      </Stack>
      <Typography variant="body2" color="text.secondary">
        Built by <ExternalLink href="https://zabrown.com">Zach Brown</ExternalLink>
      </Typography>
    </Content>
  </Dialog>
);
