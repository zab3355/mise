import { memo } from "react";
import ButtonBase from "@mui/material/ButtonBase";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { twoDigits } from "../lib/recipe";
import { colors, rules } from "../theme";
import { Photo } from "./Photo";

const Root = styled("section")(({ theme }) => ({
  marginTop: theme.spacing(3),
  [theme.breakpoints.up("md")]: { marginTop: theme.spacing(6) },
}));

const Heading = styled(Typography)(({ theme }) => ({
  paddingBottom: theme.spacing(1.5),
  marginBottom: theme.spacing(3),
  borderBottom: rules.strong,
})) as typeof Typography;

const Grid = styled("div")(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, 1fr)",
  gap: theme.spacing(2),
  [theme.breakpoints.up("md")]: { gridTemplateColumns: "repeat(4, 1fr)", gap: theme.spacing(3) },
}));

const Pick = styled(ButtonBase)({
  flexDirection: "column",
  alignItems: "stretch",
  justifyContent: "flex-start",
  textAlign: "left",
  color: colors.ink,
  "& img": { transition: "transform .4s ease" },
  "&:hover img": { transform: "scale(1.04)" },
  "&:hover, &.Mui-focusVisible": { color: colors.red },
  "&.Mui-focusVisible": { outline: `3px solid ${colors.red}`, outlineOffset: 4 },
});

const PickNumber = styled("span")(({ theme }) => ({
  ...theme.typography.kicker,
  display: "block",
  marginTop: theme.spacing(1.5),
  color: colors.muted,
}));

const PickName = styled("span")(({ theme }) => ({
  ...theme.typography.display,
  display: "block",
  marginTop: theme.spacing(0.5),
  fontSize: "1.4rem",
  transition: "color .2s",
  [theme.breakpoints.up("md")]: { fontSize: "1.75rem" },
}));

interface ExamplesProps {
  examples: readonly string[];
  onSelect: (example: string) => void;
}

export const Examples = memo(function Examples({ examples, onSelect }: ExamplesProps) {
  return (
    <Root aria-labelledby="picks-title">
      <Heading id="picks-title" variant="kicker" component="h2" color="secondary">
        Tonight&rsquo;s picks
      </Heading>
      <Grid>
        {examples.map((example, index) => (
          <Pick key={example} aria-label={example} onClick={() => onSelect(example)}>
            <Photo prompt={example} alt="" />
            <PickNumber>No. {twoDigits(index + 1)}</PickNumber>
            <PickName>{example}</PickName>
          </Pick>
        ))}
      </Grid>
    </Root>
  );
});
