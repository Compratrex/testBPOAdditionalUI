export type PermissionCode =
  | 'CustomersRead'
  | 'CustomersManage'
  | 'ProductsRead'
  | 'ProductsManage'
  | 'OrdersReadOwn'
  | 'OrdersCreate'
  | 'OrdersCancelOwn'

export const defaultCustomerPermissions: readonly PermissionCode[] = [
  'ProductsRead',
  'OrdersReadOwn',
  'OrdersCreate',
  'OrdersCancelOwn',
]
