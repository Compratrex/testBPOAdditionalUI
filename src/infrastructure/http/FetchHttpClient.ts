import type { TokenStorage } from '@/application/ports/TokenStorage'
import { ApiError } from './ApiError'

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE'

interface ProblemDetails {
  readonly title?: string
  readonly detail?: string
  readonly errors?: Record<string, readonly string[]>
}

interface ApiResponseEnvelope<TData> {
  readonly succeeded: boolean
  readonly data: TData
}

export class FetchHttpClient {
  private readonly baseUrl: string
  private readonly tokenStorage: TokenStorage

  constructor(
    baseUrl: string,
    tokenStorage: TokenStorage,
  ) {
    this.baseUrl = baseUrl
    this.tokenStorage = tokenStorage
  }

  get<TResponse>(path: string): Promise<TResponse> {
    return this.request<TResponse>('GET', path)
  }

  post<TResponse>(path: string, body?: unknown): Promise<TResponse> {
    return this.request<TResponse>('POST', path, body)
  }

  put(path: string, body: unknown): Promise<void> {
    return this.request<void>('PUT', path, body)
  }

  delete(path: string): Promise<void> {
    return this.request<void>('DELETE', path)
  }

  private async request<TResponse>(
    method: HttpMethod,
    path: string,
    body?: unknown,
  ): Promise<TResponse> {
    const response = await window.fetch(`${this.baseUrl}${path}`, {
      method,
      headers: this.buildHeaders(body),
      body: body === undefined ? undefined : JSON.stringify(body),
    })

    if (!response.ok) {
      throw await toApiError(response)
    }

    if (response.status === 204) {
      return undefined as TResponse
    }

    return unwrapApiResponse<TResponse>(await response.json())
  }

  private buildHeaders(body: unknown): HeadersInit {
    const headers: Record<string, string> = {
      Accept: 'application/json',
    }

    if (body !== undefined) {
      headers['Content-Type'] = 'application/json'
    }

    const token = this.tokenStorage.read()

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    return headers
  }
}

function unwrapApiResponse<TResponse>(payload: unknown): TResponse {
  if (isApiResponseEnvelope<TResponse>(payload)) {
    if (!payload.succeeded) {
      throw new ApiError(500, 'API returned an unsuccessful response.')
    }

    return payload.data
  }

  return payload as TResponse
}

function isApiResponseEnvelope<TData>(payload: unknown): payload is ApiResponseEnvelope<TData> {
  if (payload === null || typeof payload !== 'object') {
    return false
  }

  return 'succeeded' in payload && 'data' in payload
}

async function toApiError(response: Response): Promise<ApiError> {
  const fallbackMessage = `Request failed with ${response.status}.`

  try {
    const problem = (await response.json()) as ProblemDetails
    const validationMessage = problem.errors
      ? Object.values(problem.errors).flat().join(' ')
      : null

    return new ApiError(
      response.status,
      validationMessage ?? problem.detail ?? problem.title ?? fallbackMessage,
    )
  } catch {
    return new ApiError(response.status, fallbackMessage)
  }
}
