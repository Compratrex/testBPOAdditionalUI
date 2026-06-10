import type { SessionDecoder } from '../ports/SessionDecoder'
import type { TokenStorage } from '../ports/TokenStorage'
import type { Session } from '@/domain/session/Session'

export class RestoreSessionUseCase {
  private readonly tokenStorage: TokenStorage
  private readonly sessionDecoder: SessionDecoder

  constructor(
    tokenStorage: TokenStorage,
    sessionDecoder: SessionDecoder,
  ) {
    this.tokenStorage = tokenStorage
    this.sessionDecoder = sessionDecoder
  }

  execute(): Session | null {
    const accessToken = this.tokenStorage.read()

    if (!accessToken) {
      return null
    }

    try {
      return this.sessionDecoder.decode(accessToken)
    } catch {
      this.tokenStorage.clear()
      return null
    }
  }
}
