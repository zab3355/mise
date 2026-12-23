import { styled } from "@mui/material/styles";
import { colors } from "../theme";

const Svg = styled("svg")({ display: "block", flexShrink: 0 });

export const LogoMark = ({ size = 32 }: { size?: number }) => (
  <Svg viewBox="0 0 512 512" width={size} height={size} aria-hidden="true">
    <circle cx="186" cy="318" r="150" fill={colors.ink} />
    <circle cx="186" cy="318" r="86" fill={colors.paper} />
    <circle cx="384" cy="150" r="96" fill={colors.red} />
    <circle cx="412" cy="380" r="64" fill={colors.ink} />
  </Svg>
);

const Lockup = styled("span", { shouldForwardProp: (prop) => prop !== "size" })<{ size: number }>(({ theme, size }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: size * 0.3,
  "& > span": { ...theme.typography.display, fontSize: size * 1.22, lineHeight: 1, color: colors.ink },
}));

export const Logo = ({ size = 30 }: { size?: number }) => (
  <Lockup size={size} role="img" aria-label="mise">
    <LogoMark size={size} />
    <span aria-hidden="true">Mise</span>
  </Lockup>
);
