import type { PermissionCode } from '@/domain/permissions/PermissionCode'
import type { OrderStatus } from '@/domain/orders/Order'

type BackendPermissionCode = number | PermissionCode
type BackendOrderStatus = number | OrderStatus

const permissionByBackendValue = new Map<number, PermissionCode>([
  [1, 'CustomersRead'],
  [2, 'CustomersManage'],
  [10, 'ProductsRead'],
  [11, 'ProductsManage'],
  [20, 'OrdersReadOwn'],
  [21, 'OrdersCreate'],
  [22, 'OrdersCancelOwn'],
])

const backendValueByPermission = new Map<PermissionCode, number>(
  [...permissionByBackendValue.entries()].map(([backendValue, permission]) => [permission, backendValue]),
)
const knownPermissions = new Set<PermissionCode>(permissionByBackendValue.values())

const statusByBackendValue = new Map<number, OrderStatus>([
  [1, 'PendingPayment'],
  [2, 'Paid'],
  [3, 'Cancelled'],
])
const knownStatuses = new Set<OrderStatus>(statusByBackendValue.values())

export function mapPermissionFromBackend(value: BackendPermissionCode): PermissionCode {
  if (typeof value === 'string') {
    if (knownPermissions.has(value)) {
      return value
    }
  } else {
    const permission = permissionByBackendValue.get(value)

    if (permission) {
      return permission
    }
  }

  throw new Error(`Unknown permission code: ${String(value)}`)
}

export function mapPermissionToBackend(permission: PermissionCode): number {
  const backendValue = backendValueByPermission.get(permission)

  if (backendValue === undefined) {
    throw new Error(`Unknown permission code: ${permission}`)
  }

  return backendValue
}

export function mapOrderStatusFromBackend(value: BackendOrderStatus): OrderStatus {
  if (typeof value === 'string') {
    if (knownStatuses.has(value)) {
      return value
    }
  } else {
    const status = statusByBackendValue.get(value)

    if (status) {
      return status
    }
  }

  throw new Error(`Unknown order status: ${String(value)}`)
}
