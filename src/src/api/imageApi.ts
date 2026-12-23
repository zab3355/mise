import { postJson, stringField } from "./http";

const pending = new Map<string, Promise<string | null>>();
const resolved = new Map<string, string>();

async function requestImage(prompt: string): Promise<string | null> {
  try {
    const { ok, body } = await postJson("/api/image", { prompt });
    return (ok && stringField(body, "url")) || null;
  } catch {
    return null;
  }
}

/** Fetches a dish photo URL, sharing one request per prompt. Empty or failed lookups are retried next time. */
export function fetchImage(prompt: string): Promise<string | null> {
  let request = pending.get(prompt);
  if (!request) {
    request = requestImage(prompt).then((url) => {
      if (url) resolved.set(prompt, url);
      else pending.delete(prompt);
      return url;
    });
    pending.set(prompt, request);
  }
  return request;
}

/** Returns an already-fetched photo URL without waiting. */
export const cachedImage = (prompt: string): string | undefined => resolved.get(prompt);
