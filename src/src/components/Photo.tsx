import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import { useDishPhoto } from "../lib/useDishPhoto";
import { palette } from "../theme";
import { LogoMark } from "./Logo";

interface PhotoProps {
  prompt: string;
  alt: string;
  ratio?: string;
}

export const Photo = ({ prompt, alt, ratio = "4 / 5" }: PhotoProps) => {
  const photo = useDishPhoto(prompt);
  const frame = { width: "100%", aspectRatio: ratio, display: "block", bgcolor: palette.surface } as const;

  if (photo.status === "loading") return <Skeleton variant="rectangular" sx={{ ...frame, transform: "none" }} aria-label="Loading photo" />;
  if (!photo.url) {
    return (
      <Box sx={{ ...frame, display: "grid", placeItems: "center" }}>
        <Box sx={{ opacity: 0.25 }}>
          <LogoMark size={56} />
        </Box>
      </Box>
    );
  }
  return <Box component="img" src={photo.url} alt={alt} className="fade-up" loading="lazy" sx={{ ...frame, objectFit: "cover" }} />;
};
