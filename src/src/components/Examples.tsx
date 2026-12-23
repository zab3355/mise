import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import { condensed, kicker, palette } from "../theme";
import { Photo } from "./Photo";

interface ExamplesProps {
  examples: string[];
  onSelect: (example: string) => void;
  disabled?: boolean;
}

export const Examples = ({ examples, onSelect, disabled }: ExamplesProps) => (
  <Box component="section" aria-labelledby="picks-title">
    <Typography id="picks-title" component="h2" sx={{ ...kicker, color: palette.red, pb: 1.5, mb: 3, borderBottom: `2px solid ${palette.ink}` }}>
      Tonight&rsquo;s picks
    </Typography>
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }, gap: { xs: 2, md: 3 } }}>
      {examples.map((example, index) => (
        <ButtonBase
          key={example}
          aria-label={example}
          disabled={disabled}
          onClick={() => onSelect(example)}
          sx={{
            display: "block",
            textAlign: "left",
            "& img": { transition: "transform .4s ease" },
            "&:hover img": { transform: "scale(1.04)" },
            "&:hover .pick-name": { color: palette.red },
            "&.Mui-focusVisible": { outline: `3px solid ${palette.red}`, outlineOffset: 4 },
          }}
        >
          <Box sx={{ overflow: "hidden" }}>
            <Photo prompt={example} alt="" ratio="4 / 5" />
          </Box>
          <Typography component="span" sx={{ ...kicker, display: "block", color: palette.muted, mt: 1.5 }}>
            No. {String(index + 1).padStart(2, "0")}
          </Typography>
          <Typography
            component="span"
            className="pick-name"
            sx={{ ...condensed, display: "block", fontSize: { xs: "1.4rem", md: "1.75rem" }, lineHeight: 0.95, mt: 0.5, transition: "color .2s" }}
          >
            {example}
          </Typography>
        </ButtonBase>
      ))}
    </Box>
  </Box>
);
