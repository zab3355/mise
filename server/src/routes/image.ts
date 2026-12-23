import { Router } from "express";
import { z } from "zod";
import { ImageSearch } from "../services/imageSearch";
import { TTLCache } from "../util/cache";

const ImageRequestSchema = z.object({
  prompt: z.string().trim().min(1).max(200)
});

export const createImageRouter = (imageSearch: ImageSearch | undefined, cache: TTLCache<string | null>) => {
  const router = Router();

  if (!imageSearch) {
    console.warn("UNSPLASH_ACCESS_KEY not configured; /api/image will return no images");
  }

  router.post("/", async (req, res) => {
    const parsed = ImageRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid prompt" });
    }
    if (!imageSearch) {
      return res.json({ url: null });
    }

    try {
      const { value: url } = await cache.getOrSet(parsed.data.prompt, () => imageSearch(parsed.data.prompt));
      return res.json({ url });
    } catch (error) {
      console.error("Image search error:", error);
      return res.status(502).json({ url: null });
    }
  });

  return router;
};
