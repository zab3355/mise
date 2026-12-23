import { API_BASE_URL } from "./config";

export const NETWORK_ERROR = "Network error. Check your connection and try again.";

export interface JsonResult {
  ok: boolean;
  status: number;
  body: unknown;
}

/** POSTs JSON to the API. Network failures become a friendly error; aborts are rethrown unchanged. */
export async function postJson(path: string, payload: unknown, signal?: AbortSignal): Promise<JsonResult> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error(NETWORK_ERROR);
  }

  const body: unknown = await response.json().catch(() => undefined);
  return { ok: response.ok, status: response.status, body };
}

/** Reads a string field from an untyped JSON body. */
export function stringField(body: unknown, field: string): string | undefined {
  const value = body && typeof body === "object" ? (body as Record<string, unknown>)[field] : undefined;
  return typeof value === "string" ? value : undefined;
}
