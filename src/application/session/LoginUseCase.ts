import type { AuthGateway, LoginCredentials } from '../ports/AuthGateway'
import type { SessionDecoder } from '../ports/SessionDecoder'
import type { TokenStorage } from '../ports/TokenStorage'
import type { Session } from '@/domain/session/Session'

export class LoginUseCase {
  private readonly authGateway: AuthGateway
  private readonly tokenStorage: TokenStorage
  private readonly sessionDecoder: SessionDecoder

  constructor(
    authGateway: AuthGateway,
    tokenStorage: TokenStorage,
    sessionDecoder: SessionDecoder,
  ) {
    this.authGateway = authGateway
    this.tokenStorage = tokenStorage
    this.sessionDecoder = sessionDecoder
  }

  async execute(credentials: LoginCredentials): Promise<Session> {
    const session = await this.authGateway.login(credentials)
    this.tokenStorage.write(session.accessToken)

    return this.sessionDecoder.decode(session.accessToken)
  }
}
