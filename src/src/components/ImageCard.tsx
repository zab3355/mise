import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import { fetchImage } from "../api/imageApi";
import { palette } from "../theme";

interface ImageCardProps {
  alt: string;
  prompt: string;
}

export const ImageCard = ({ alt, prompt }: ImageCardProps) => {
  const [image, setImage] = useState<{ prompt: string; url: string | null } | null>(null);

  useEffect(() => {
    let active = true;
    fetchImage(prompt).then((url) => {
      if (active) setImage({ prompt, url });
    });
    return () => {
      active = false;
    };
  }, [prompt]);

  const frame = {
    width: "100%",
    aspectRatio: "4 / 5",
    borderRadius: "24px",
    overflow: "hidden",
    bgcolor: palette.paperDeep,
    boxShadow: "0 30px 60px -36px rgba(31, 27, 22, 0.55)",
  } as const;

  if (!image || image.prompt !== prompt) {
    return <Skeleton variant="rectangular" sx={{ ...frame, transform: "none" }} aria-label="Loading photo" />;
  }

  if (!image.url) {
    return (
      <Box sx={{ ...frame, display: "grid", placeItems: "center", p: 4 }}>
        <Box component="img" src="/mise-hero.svg" alt="" sx={{ width: "80%", opacity: 0.9 }} />
      </Box>
    );
  }

  return <Box component="img" src={image.url} alt={alt} className="fade-up" sx={{ ...frame, objectFit: "cover", display: "block" }} />;
};
