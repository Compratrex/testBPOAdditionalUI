import type { PermissionCode } from '../permissions/PermissionCode'

export interface Customer {
  readonly id: string
  readonly email: string
  readonly fullName: string
  readonly legalAddress: string
  readonly permissions: readonly PermissionCode[]
  readonly version: number
}

export interface CustomerDraft {
  readonly email: string
  readonly fullName: string
  readonly legalAddress: string
  readonly permissions: readonly PermissionCode[]
}
