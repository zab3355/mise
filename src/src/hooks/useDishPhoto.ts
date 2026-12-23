import { useEffect, useState } from "react";
import { cachedImage, fetchImage } from "../api/imageApi";

/** Photo URL for a prompt: `undefined` while loading, `null` when no photo was found. */
export function useDishPhoto(prompt: string): string | null | undefined {
  const cached = cachedImage(prompt);
  const [result, setResult] = useState<{ prompt: string; url: string | null }>();

  useEffect(() => {
    if (cached) return;
    let active = true;
    void fetchImage(prompt).then((url) => {
      if (active) setResult({ prompt, url });
    });
    return () => {
      active = false;
    };
  }, [prompt, cached]);

  if (cached) return cached;
  return result?.prompt === prompt ? result.url : undefined;
}
