import { config } from './config';

export type ApiResult<T> =
  | { state: 'ok'; data: T }
  | { state: 'offline' }
  | { state: 'error'; status: number; code: string; requestId?: string };

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

export async function request<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
  if (!config.isApiConfigured) return { state: 'offline' };

  try {
    const response = await fetch(`${config.apiBaseUrl}${path}`, {
      method: options.method ?? 'GET',
      headers: options.body ? { 'Content-Type': 'application/json' } : undefined,
      body: options.body ? JSON.stringify(options.body) : undefined,
      credentials: 'include',
      signal: options.signal,
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => null)) as { error?: { code?: string } } | null;
      return {
        state: 'error',
        status: response.status,
        code: payload?.error?.code ?? 'request_failed',
        requestId: response.headers.get('X-Request-Id') ?? undefined,
      };
    }

    return { state: 'ok', data: (await response.json()) as T };
  } catch {
    return { state: 'error', status: 0, code: 'network_error' };
  }
}
