import type { AuthGateway, LoginCredentials } from '@/application/ports/AuthGateway'
import type { Session } from '@/domain/session/Session'
import type { FetchHttpClient } from '../http/FetchHttpClient'
import { JwtSessionDecoder } from '../auth/JwtSessionDecoder'

interface LoginResponseDto {
  readonly accessToken: string
}

export class HttpAuthGateway implements AuthGateway {
  private readonly httpClient: FetchHttpClient
  private readonly sessionDecoder = new JwtSessionDecoder()

  constructor(httpClient: FetchHttpClient) {
    this.httpClient = httpClient
  }

  async login(credentials: LoginCredentials): Promise<Session> {
    const response = await this.httpClient.post<LoginResponseDto>('/api/auth/login', {
      email: credentials.email,
      password: credentials.password,
    })

    return this.sessionDecoder.decode(response.accessToken)
  }
}
