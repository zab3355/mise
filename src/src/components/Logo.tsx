import Box from "@mui/material/Box";
import { condensed, palette } from "../theme";

export const LogoMark = ({ size = 32, inverted = false }: { size?: number; inverted?: boolean }) => {
  const ink = inverted ? "#fff" : palette.ink;
  return (
    <Box component="svg" viewBox="0 0 512 512" width={size} height={size} aria-hidden sx={{ display: "block", flexShrink: 0 }}>
      <circle cx="186" cy="318" r="150" fill={ink} />
      <circle cx="186" cy="318" r="86" fill={inverted ? palette.ink : "#fff"} />
      <circle cx="384" cy="150" r="96" fill={palette.red} />
      <circle cx="412" cy="380" r="64" fill={ink} />
    </Box>
  );
};

export const Logo = ({ size = 30 }: { size?: number }) => (
  <Box role="img" aria-label="mise" sx={{ display: "inline-flex", alignItems: "center", gap: `${size * 0.3}px` }}>
    <LogoMark size={size} />
    <Box component="span" aria-hidden sx={{ ...condensed, fontSize: size * 1.22, lineHeight: 1, color: palette.ink }}>
      Mise
    </Box>
  </Box>
);
