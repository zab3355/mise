import { createTheme } from "@mui/material/styles";

export const palette = {
  paper: "#ffffff",
  surface: "#f1f0ec",
  ink: "#111111",
  inkSoft: "#4a4a4a",
  muted: "#8a8a8a",
  line: "rgba(17, 17, 17, 0.12)",
  red: "#e3262f",
} as const;

export const display = "'Archivo Variable', 'Arial Narrow', sans-serif";
const sans = "'Inter Variable', Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";

export const condensed = {
  fontFamily: display,
  fontStretch: "64%",
  fontWeight: 860,
  textTransform: "uppercase",
  letterSpacing: "-0.01em",
} as const;

export const kicker = {
  fontFamily: display,
  fontStretch: "100%",
  fontWeight: 700,
  fontSize: "0.75rem",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
} as const;

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: palette.ink, contrastText: "#fff" },
    secondary: { main: palette.red, contrastText: "#fff" },
    background: { default: palette.paper, paper: palette.paper },
    text: { primary: palette.ink, secondary: palette.inkSoft },
    divider: palette.line,
  },
  typography: {
    fontFamily: sans,
    h1: { ...condensed, fontSize: "clamp(3.2rem, 9vw, 7.5rem)", lineHeight: 0.9 },
    h2: { ...condensed, fontSize: "clamp(2.6rem, 6vw, 4.75rem)", lineHeight: 0.92 },
    h3: { ...condensed, fontSize: "1.9rem", lineHeight: 1 },
    body1: { fontSize: "1rem", lineHeight: 1.65 },
    body2: { fontSize: "0.9rem", lineHeight: 1.6 },
    overline: { ...kicker, lineHeight: 1.6 },
    button: { ...kicker, fontSize: "0.85rem" },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: palette.paper },
        "::selection": { background: palette.red, color: "#fff" },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 4, paddingInline: 24 },
        containedPrimary: { "&:hover": { backgroundColor: palette.red } },
      },
    },
    MuiLink: { styleOverrides: { root: { color: palette.ink, fontWeight: 600, textDecorationColor: palette.red } } },
  },
});
