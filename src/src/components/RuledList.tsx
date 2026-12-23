import { styled } from "@mui/material/styles";
import { rules } from "../theme";

interface RuledListProps {
  /** Width of the leading marker column (an amount or a step number), in px. */
  markerWidth: number;
  /** Vertical padding of each row, in theme spacing units. */
  rowSpacing?: number;
}

/** A list under a strong rule, with a hairline below each row and a marker column beside the content. */
export const RuledList = styled("ul", {
  shouldForwardProp: (prop) => prop !== "markerWidth" && prop !== "rowSpacing",
})<RuledListProps>(({ theme, markerWidth, rowSpacing = 1.5 }) => ({
  listStyle: "none",
  margin: 0,
  padding: 0,
  borderTop: rules.strong,
  "& > li": {
    display: "grid",
    gridTemplateColumns: `${markerWidth}px 1fr`,
    columnGap: theme.spacing(2),
    alignItems: "baseline",
    padding: theme.spacing(rowSpacing, 0),
    borderBottom: rules.hairline,
  },
}));
