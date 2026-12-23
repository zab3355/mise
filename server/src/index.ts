import "dotenv/config";
import { createApp } from "./app";
import { loadConfig } from "./config";
import { resolveProvider } from "./providers";
import { createUnsplashImageSearch } from "./services/imageSearch";

const config = loadConfig();
const app = createApp({
  config,
  provider: resolveProvider(config),
  imageSearch: config.unsplashAccessKey ? createUnsplashImageSearch(config.unsplashAccessKey) : undefined
});

app.listen(config.port, () => {
  console.log(`mise. api listening on port ${config.port}`);
});
