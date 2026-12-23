import Skeleton from "@mui/material/Skeleton";
import { styled } from "@mui/material/styles";
import { useDishPhoto } from "../hooks/useDishPhoto";
import { colors } from "../theme";
import { LogoMark } from "./Logo";

/** Fixed-ratio frame; whatever it shows (skeleton, photo or placeholder) fills it exactly. */
const Frame = styled("div", { shouldForwardProp: (prop) => prop !== "ratio" })<{ ratio: string }>(({ ratio }) => ({
  position: "relative",
  width: "100%",
  aspectRatio: ratio,
  overflow: "hidden",
  backgroundColor: colors.surface,
  "& > *": { position: "absolute", inset: 0, width: "100%", height: "100%" },
}));

const Image = styled("img")({ objectFit: "cover" });

const Placeholder = styled("div")({ display: "grid", placeItems: "center", opacity: 0.25 });

interface PhotoProps {
  prompt: string;
  alt: string;
  ratio?: string;
}

export const Photo = ({ prompt, alt, ratio = "4 / 5" }: PhotoProps) => {
  const url = useDishPhoto(prompt);

  return (
    <Frame ratio={ratio}>
      {url === undefined && <Skeleton variant="rectangular" aria-label="Loading photo" />}
      {url && <Image src={url} alt={alt} className="fade-up" loading="lazy" />}
      {url === null && (
        <Placeholder>
          <LogoMark size={56} />
        </Placeholder>
      )}
    </Frame>
  );
};
