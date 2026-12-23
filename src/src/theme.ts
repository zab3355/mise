import type { CSSProperties } from "react";
import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface TypeText {
    muted: string;
  }
  interface TypographyVariants {
    display: CSSProperties;
    kicker: CSSProperties;
  }
  interface TypographyVariantsOptions {
    display?: CSSProperties;
    kicker?: CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    display: true;
    kicker: true;
  }
}

export const colors = {
  paper: "#ffffff",
  surface: "#f1f0ec",
  ink: "#111111",
  inkSoft: "#4a4a4a",
  muted: "#8a8a8a",
  line: "rgba(17, 17, 17, 0.12)",
  red: "#e3262f",
} as const;

export const rules = {
  heavy: `4px solid ${colors.ink}`,
  strong: `2px solid ${colors.ink}`,
  hairline: `1px solid ${colors.line}`,
} as const;

const displayFont = "'Archivo Variable', 'Arial Narrow', sans-serif";
const bodyFont = "'Inter Variable', Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";

const condensed = {
  fontFamily: displayFont,
  fontStretch: "64%",
  fontWeight: 860,
  textTransform: "uppercase",
  letterSpacing: "-0.01em",
  lineHeight: 0.95,
} as const;

const kicker = {
  fontFamily: displayFont,
  fontStretch: "100%",
  fontWeight: 700,
  fontSize: "0.75rem",
  lineHeight: 1.6,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
} as const;

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: colors.ink, contrastText: colors.paper },
    secondary: { main: colors.red, contrastText: colors.paper },
    background: { default: colors.paper, paper: colors.paper },
    text: { primary: colors.ink, secondary: colors.inkSoft, muted: colors.muted },
    divider: colors.line,
  },
  typography: {
    fontFamily: bodyFont,
    h1: { ...condensed, fontSize: "clamp(3.2rem, 9vw, 7.5rem)", lineHeight: 0.9 },
    h2: { ...condensed, fontSize: "clamp(2.6rem, 6vw, 4.75rem)", lineHeight: 0.92 },
    h3: { ...condensed, fontSize: "1.9rem", lineHeight: 1 },
    display: condensed,
    kicker,
    subtitle1: { fontSize: "1.15rem", lineHeight: 1.55 },
    body1: { fontSize: "1rem", lineHeight: 1.65 },
    body2: { fontSize: "0.9rem", lineHeight: 1.6 },
    button: { ...kicker, fontSize: "0.85rem" },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiCssBaseline: {
      styleOverrides: { "::selection": { background: colors.red, color: colors.paper } },
    },
    MuiTypography: {
      defaultProps: { variantMapping: { display: "span", kicker: "p" } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { paddingInline: 24 },
        containedPrimary: { "&:hover": { backgroundColor: colors.red } },
      },
    },
    MuiLink: {
      styleOverrides: { root: { color: colors.ink, fontWeight: 600, textDecorationColor: colors.red } },
    },
    MuiAlert: {
      defaultProps: { variant: "outlined" },
    },
    MuiChip: {
      styleOverrides: { outlined: { borderRadius: 4, borderColor: colors.ink } },
    },
    MuiDialog: {
      styleOverrides: { paper: { border: rules.strong, boxShadow: `8px 8px 0 ${colors.red}` } },
    },
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: 0 },
        list: { gap: 24 },
        indicator: { height: 3, backgroundColor: colors.red },
      },
    },
    MuiTab: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          ...kicker,
          fontSize: "0.8rem",
          minHeight: 0,
          minWidth: 0,
          padding: "10px 0",
          color: colors.muted,
          "&.Mui-selected": { color: colors.ink },
        },
      },
    },
  },
});
