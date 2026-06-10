import type { Session } from '@/domain/session/Session'

export interface LoginCredentials {
  readonly email: string
  readonly password: string
}

export interface AuthGateway {
  login(credentials: LoginCredentials): Promise<Session>
}
