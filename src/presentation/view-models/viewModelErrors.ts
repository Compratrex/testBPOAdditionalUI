import { ApiError } from '@/infrastructure/http/ApiError'

export function toDisplayError(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message
  }

  if (error instanceof TypeError) {
    return 'API is unavailable. Check backend URL and CORS settings.'
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Unexpected error.'
}
