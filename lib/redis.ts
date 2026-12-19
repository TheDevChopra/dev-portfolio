import { Redis } from "@upstash/redis";

// Upstash Redis over REST. Vercel's Upstash integration sets KV_REST_API_URL and KV_REST_API_TOKEN;
// a database made in the Upstash console gives UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN.
// Locally, `vercel env pull .env` copies them into .env (git-ignored).
const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

// null when no database is connected, so callers can skip their work instead of failing.
export const redis = url && token ? new Redis({ url, token }) : null;
