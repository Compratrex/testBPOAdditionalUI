import type { SessionDecoder } from '@/application/ports/SessionDecoder'
import type { PermissionCode } from '@/domain/permissions/PermissionCode'
import type { Session, UserRole } from '@/domain/session/Session'

interface JwtPayload {
  readonly sub?: string
  readonly permission?: string | readonly string[]
  readonly exp?: number
  readonly [claim: string]: unknown
}

const emailClaim = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'
const nameIdentifierClaim =
  'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'
const roleClaim = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'

export class JwtSessionDecoder implements SessionDecoder {
  decode(accessToken: string): Session {
    const payload = decodePayload(accessToken)
    const userId = readString(payload[nameIdentifierClaim]) ?? payload.sub
    const email = readString(payload[emailClaim])
    const role = readString(payload[roleClaim]) as UserRole | null

    if (!userId || !email || !role) {
      throw new Error('Token does not contain required user claims.')
    }

    if (payload.exp && payload.exp * 1000 <= Date.now()) {
      throw new Error('Token expired.')
    }

    return {
      accessToken,
      userId,
      email,
      role,
      permissions: readPermissions(payload.permission),
    }
  }
}

function decodePayload(accessToken: string): JwtPayload {
  const [, payload] = accessToken.split('.')

  if (!payload) {
    throw new Error('Invalid token format.')
  }

  const normalizedPayload = payload.replace(/-/g, '+').replace(/_/g, '/')
  const json = decodeURIComponent(
    window
      .atob(normalizedPayload)
      .split('')
      .map((character) => `%${character.charCodeAt(0).toString(16).padStart(2, '0')}`)
      .join(''),
  )

  return JSON.parse(json) as JwtPayload
}

function readString(value: unknown): string | null {
  return typeof value === 'string' && value.length > 0 ? value : null
}

function readPermissions(value: string | readonly string[] | undefined): readonly PermissionCode[] {
  if (!value) {
    return []
  }

  const permissions = Array.isArray(value) ? value : [value]

  return permissions.filter(isPermissionCode)
}

function isPermissionCode(value: string): value is PermissionCode {
  return [
    'CustomersRead',
    'CustomersManage',
    'ProductsRead',
    'ProductsManage',
    'OrdersReadOwn',
    'OrdersCreate',
    'OrdersCancelOwn',
  ].includes(value)
}
