import { alpha, createTheme } from "@mui/material/styles";

export const palette = {
  paper: "#f6f0e5",
  paperDeep: "#ece2d0",
  card: "#fffcf6",
  ink: "#1f1b16",
  inkSoft: "#5c5247",
  muted: "#8a7f72",
  line: "rgba(31, 27, 22, 0.12)",
  terracotta: "#c8553d",
  terracottaDark: "#a8432e",
  sage: "#6f7f5d",
} as const;

export const serif = "'Instrument Serif', Georgia, 'Times New Roman', serif";
const sans = "'Inter Variable', Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: palette.terracotta, dark: palette.terracottaDark, contrastText: "#fff" },
    secondary: { main: palette.sage },
    background: { default: palette.paper, paper: palette.card },
    text: { primary: palette.ink, secondary: palette.inkSoft },
    divider: palette.line,
  },
  typography: {
    fontFamily: sans,
    h1: { fontFamily: serif, fontWeight: 400, fontSize: "clamp(2.75rem, 6vw, 4.75rem)", lineHeight: 1.02, letterSpacing: "-0.02em" },
    h2: { fontFamily: serif, fontWeight: 400, fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)", lineHeight: 1.05, letterSpacing: "-0.015em" },
    h3: { fontFamily: serif, fontWeight: 400, fontSize: "1.9rem", lineHeight: 1.15 },
    body1: { fontSize: "1rem", lineHeight: 1.65 },
    body2: { fontSize: "0.9rem", lineHeight: 1.6 },
    overline: { fontWeight: 600, fontSize: "0.72rem", letterSpacing: "0.16em", lineHeight: 1.6 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: palette.paper },
        "::selection": { background: alpha(palette.terracotta, 0.2) },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, paddingInline: 22 } },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 999, fontWeight: 500 },
        outlined: { borderColor: palette.line, backgroundColor: alpha(palette.card, 0.7) },
      },
    },
  },
});
