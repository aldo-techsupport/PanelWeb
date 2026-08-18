/**
 * API foundation.
 *
 * The panel currently runs against in-memory mock repositories. When the
 * Flask backend is ready, service modules in this folder can switch from
 * `mockResult(...)` to `apiRequest(...)` without touching any UI code.
 *
 * Configure the backend base URL with:
 *   NUXT_PUBLIC_API_BASE=http://localhost:8000/api
 */

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

/** Base URL of the (future) Flask REST API. Empty string while mocked. */
export function apiBaseUrl(): string {
  try {
    return (useRuntimeConfig().public.apiBase as string) ?? ''
  }
  catch {
    return ''
  }
}

export function isApiConfigured(): boolean {
  return apiBaseUrl().length > 0
}

/**
 * Thin fetch wrapper for the Flask API.
 * Unused while the panel runs on mock repositories, kept ready so the
 * switch is a one-liner per service method.
 */
export async function apiRequest<T>(method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE', path: string, body?: unknown): Promise<T> {
  const base = apiBaseUrl()
  if (!base) {
    throw new ApiError(0, 'NUXT_PUBLIC_API_BASE is not configured')
  }

  const response = await fetch(`${base}${path}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (!response.ok) {
    const text = await response.text().catch(() => response.statusText)
    throw new ApiError(response.status, text || `Request failed with status ${response.status}`)
  }

  if (response.status === 204) {
    return undefined as T
  }
  return (await response.json()) as T
}

/** Deep clone so mock state can never be mutated through UI references. */
export function clone<T>(value: T): T {
  return typeof structuredClone === 'function'
    ? structuredClone(value)
    : JSON.parse(JSON.stringify(value)) as T
}

const randomBetween = (min: number, max: number) => Math.floor(min + Math.random() * (max - min))

/** Simulate realistic REST latency for mock reads. */
export function mockResult<T>(producer: () => T, ms?: number): Promise<T> {
  const latency = ms ?? randomBetween(220, 560)
  return new Promise(resolve => setTimeout(() => resolve(producer()), latency))
}

/** Simulate a slower mutating operation (create / delete / restart / ...). */
export function mockMutation<T>(producer: () => T, ms?: number): Promise<T> {
  const latency = ms ?? randomBetween(500, 1100)
  return new Promise(resolve => setTimeout(() => resolve(producer()), latency))
}

/** Simulate a long staged operation (install, backup, ...) with progress callback. */
export function mockStaged(
  stages: string[],
  onStage: (stage: string, index: number) => void,
  perStageMs = 650,
): Promise<void> {
  return new Promise((resolve) => {
    let i = 0
    const next = () => {
      if (i >= stages.length) {
        resolve()
        return
      }
      onStage(stages[i], i)
      i += 1
      setTimeout(next, perStageMs)
    }
    next()
  })
}
