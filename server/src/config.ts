import { z } from "zod";

const DEFAULT_CORS_ORIGINS = ["https://mise.zabrown.com", "http://localhost:5173", "http://localhost:4173"];

const csvList = z
  .string()
  .transform((value) => value.split(",").map((item) => item.trim()).filter(Boolean));

const EnvSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3001),
  CORS_ORIGINS: csvList.optional(),
  RATE_LIMIT_PER_MINUTE: z.coerce.number().int().positive().default(20),
  TRUST_PROXY_HOPS: z.coerce.number().int().nonnegative().default(2),
  UNSPLASH_ACCESS_KEY: z.string().min(1).optional(),
  GROQ_API_KEY: z.string().min(1).optional(),
  GROQ_MODEL: z.string().min(1).optional()
});

export type AppConfig = {
  port: number;
  corsOrigins: string[];
  rateLimitPerMinute: number;
  trustProxyHops: number;
  unsplashAccessKey?: string;
  groqApiKey?: string;
  groqModel?: string;
};

export const loadConfig = (env: NodeJS.ProcessEnv = process.env): AppConfig => {
  const parsed = EnvSchema.parse(env);
  return {
    port: parsed.PORT,
    corsOrigins: parsed.CORS_ORIGINS?.length ? parsed.CORS_ORIGINS : DEFAULT_CORS_ORIGINS,
    rateLimitPerMinute: parsed.RATE_LIMIT_PER_MINUTE,
    trustProxyHops: parsed.TRUST_PROXY_HOPS,
    unsplashAccessKey: parsed.UNSPLASH_ACCESS_KEY,
    groqApiKey: parsed.GROQ_API_KEY,
    groqModel: parsed.GROQ_MODEL
  };
};
