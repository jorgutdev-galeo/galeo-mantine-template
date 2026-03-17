import { ApiError } from './apiError';

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  query?: Record<string, string | number | boolean | null | undefined>;
  headers?: Record<string, string>;
  body?: unknown;
  signal?: AbortSignal;
};

const DEFAULT_HEADERS: Record<string, string> = {
  Accept: 'application/json',
};

function buildUrl(path: string, query?: RequestOptions['query']) {
  const base = import.meta.env.VITE_API_BASE_URL ?? '';
  const url = new URL(path, base || window.location.origin);
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v === null || v === undefined) continue;
      url.searchParams.set(k, String(v));
    }
  }
  return url.toString();
}

async function parseJsonSafe(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as Json;
  } catch {
    return text;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export async function apiRequest<T = unknown>(
  path: string,
  options: RequestOptions = {},
) {
  const url = buildUrl(path, options.query);

  const hasBody = options.body !== undefined;
  const headers: Record<string, string> = {
    ...DEFAULT_HEADERS,
    ...(hasBody ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers ?? {}),
  };

  const res = await fetch(url, {
    method: options.method ?? 'GET',
    headers,
    body: hasBody ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  });

  if (res.ok) {
    return (await parseJsonSafe(res)) as T;
  }

  const payload = await parseJsonSafe(res);
  const message =
    isRecord(payload) && 'detail' in payload
      ? String(payload.detail)
      : `Request failed with status ${res.status}`;

  throw new ApiError({
    message,
    status: res.status,
    url,
    details: payload,
  });
}

export const api = {
  get: <T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    apiRequest<T>(path, { ...options, method: 'GET' }),
  post: <T>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, 'method' | 'body'>,
  ) => apiRequest<T>(path, { ...options, method: 'POST', body }),
  put: <T>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, 'method' | 'body'>,
  ) => apiRequest<T>(path, { ...options, method: 'PUT', body }),
  patch: <T>(
    path: string,
    body?: unknown,
    options?: Omit<RequestOptions, 'method' | 'body'>,
  ) => apiRequest<T>(path, { ...options, method: 'PATCH', body }),
  del: <T>(path: string, options?: Omit<RequestOptions, 'method' | 'body'>) =>
    apiRequest<T>(path, { ...options, method: 'DELETE' }),
};
