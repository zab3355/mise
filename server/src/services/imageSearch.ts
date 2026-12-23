import { z } from "zod";

const UNSPLASH_SEARCH_URL = "https://api.unsplash.com/search/photos";
const REQUEST_TIMEOUT_MS = 10_000;

const UnsplashSearchSchema = z.object({
  results: z.array(z.object({ urls: z.object({ regular: z.string().url() }) }))
});

export type ImageSearch = (query: string) => Promise<string | null>;

export const createUnsplashImageSearch = (accessKey: string, fetchImpl: typeof fetch = fetch): ImageSearch =>
  async (query) => {
    const url = new URL(UNSPLASH_SEARCH_URL);
    url.searchParams.set("query", query);
    url.searchParams.set("per_page", "1");
    url.searchParams.set("orientation", "landscape");

    const response = await fetchImpl(url, {
      headers: { Authorization: `Client-ID ${accessKey}`, "Accept-Version": "v1" },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
    });
    if (!response.ok) {
      throw new Error(`Unsplash search failed with status ${response.status}`);
    }

    const body = UnsplashSearchSchema.parse(await response.json());
    return body.results[0]?.urls.regular ?? null;
  };
