import { useEffect, useState } from "react";
import { fetchImage } from "../api/imageApi";

type PhotoState = { status: "loading" } | { status: "ready"; url: string | null };

export function useDishPhoto(prompt: string): PhotoState {
  const [result, setResult] = useState<{ prompt: string; url: string | null } | null>(null);

  useEffect(() => {
    let active = true;
    fetchImage(prompt).then((url) => {
      if (active) setResult({ prompt, url });
    });
    return () => {
      active = false;
    };
  }, [prompt]);

  return result?.prompt === prompt ? { status: "ready", url: result.url } : { status: "loading" };
}
