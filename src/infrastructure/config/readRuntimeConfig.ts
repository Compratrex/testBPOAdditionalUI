export interface RuntimeConfig {
  readonly apiBaseUrl: string
}

export function readRuntimeConfig(): RuntimeConfig {
  return {
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000',
  }
}
