import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import { palette, serif } from "../theme";

interface AboutProps {
  open: boolean;
  onClose: () => void;
}

const STACK = ["React 19", "TypeScript", "Material UI", "Express", "Groq", "Unsplash", "Zod", "Vite"];

export const About = ({ open, onClose }: AboutProps) => (
  <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth aria-labelledby="about-title" slotProps={{ paper: { sx: { borderRadius: "24px", bgcolor: palette.card } } }}>
    <IconButton onClick={onClose} aria-label="Close" sx={{ position: "absolute", right: 12, top: 12, color: "text.secondary" }}>
      <CloseIcon />
    </IconButton>
    <DialogContent sx={{ px: { xs: 3, sm: 5 }, py: 5 }}>
      <Typography id="about-title" sx={{ fontFamily: serif, fontSize: "2.4rem", lineHeight: 1.1, mb: 2 }}>
        About mise<Box component="span" sx={{ color: palette.terracotta }}>.</Box>
      </Typography>
      <Typography paragraph color="text.secondary">
        The name comes from <em>mise en place</em>: having every ingredient prepped and ready before you cook. Name any dish
        and mise. writes the recipe, with vegan, gluten-free and meat variants where they make sense. Change the servings and
        every quantity rescales.
      </Typography>
      <Typography paragraph color="text.secondary">
        Recipes are generated with{" "}
        <Link href="https://groq.com" target="_blank" rel="noopener noreferrer">
          Groq
        </Link>{" "}
        and validated end to end; photos come from Unsplash.
      </Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, my: 3 }}>
        {STACK.map((tech) => (
          <Chip key={tech} label={tech} size="small" variant="outlined" />
        ))}
      </Box>
      <Typography variant="body2" color="text.secondary">
        Built by{" "}
        <Link href="https://zabrown.com" target="_blank" rel="noopener noreferrer">
          Zach Brown
        </Link>
      </Typography>
    </DialogContent>
  </Dialog>
);
