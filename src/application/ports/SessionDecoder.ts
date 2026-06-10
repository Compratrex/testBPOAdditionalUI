import type { Session } from '@/domain/session/Session'

export interface SessionDecoder {
  decode(accessToken: string): Session
}
