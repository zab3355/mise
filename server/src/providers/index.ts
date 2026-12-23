import { AppConfig } from "../config";
import { GroqProvider } from "./groq.provider";
import { RecipeProvider } from "./types";

export const resolveProvider = (config: AppConfig): RecipeProvider =>
  new GroqProvider({ apiKey: config.groqApiKey, model: config.groqModel });
