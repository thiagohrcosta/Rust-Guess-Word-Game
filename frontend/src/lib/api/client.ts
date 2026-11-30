import { API_BASE_URL } from "@/lib/config";

/** Error thrown for any non-2xx response from the game API. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly body?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type ApiRequestInit = Omit<RequestInit, "body"> & {
  /** Serialized as JSON, with the matching Content-Type. */
  json?: unknown;
  /** Raw body (FormData, Blob, ...); sent as-is. */
  body?: BodyInit;
};

const BASE = API_BASE_URL.replace(/\/+$/, "");

async function parseBody(res: Response): Promise<unknown> {
  const isJson = res.headers.get("content-type")?.includes("application/json");
  if (!isJson) return undefined;
  const text = await res.text();
  return text ? JSON.parse(text) : undefined;
}

/**
 * Typed fetch wrapper for the Rust game API.
 *
 * `credentials: "include"` sends the session cookie from the browser, so the
 * same client works once the backend issues an httpOnly auth cookie.
 * `path` is appended to the base URL, so a base like `https://host/api` keeps
 * its prefix.
 */
export async function apiFetch<T>(path: string, { json, body, headers, ...init }: ApiRequestInit = {}): Promise<T> {
  const finalHeaders = new Headers(headers);
  if (!finalHeaders.has("Accept")) finalHeaders.set("Accept", "application/json");
  if (json !== undefined && !finalHeaders.has("Content-Type")) {
    finalHeaders.set("Content-Type", "application/json");
  }

  const res = await fetch(`${BASE}${path.startsWith("/") ? path : `/${path}`}`, {
    ...init,
    credentials: "include",
    headers: finalHeaders,
    body: json !== undefined ? JSON.stringify(json) : body,
  });

  const data = await parseBody(res).catch(() => undefined);
  if (!res.ok) throw new ApiError(res.status, `API ${res.status} on ${path}`, data);
  return data as T;
}
