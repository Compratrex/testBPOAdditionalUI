import type { PermissionCode } from '../permissions/PermissionCode'

export type UserRole = 'Administrator' | 'Customer'

export interface Session {
  readonly accessToken: string
  readonly userId: string
  readonly email: string
  readonly role: UserRole
  readonly permissions: readonly PermissionCode[]
}

export function hasPermission(session: Session | null, permission: PermissionCode): boolean {
  return session?.permissions.includes(permission) ?? false
}
