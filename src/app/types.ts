import type { CreateCustomerUseCase } from '@/application/customers/CreateCustomerUseCase'
import type { DeleteCustomerUseCase } from '@/application/customers/DeleteCustomerUseCase'
import type { GetCustomersUseCase } from '@/application/customers/GetCustomersUseCase'
import type { UpdateCustomerUseCase } from '@/application/customers/UpdateCustomerUseCase'
import type { LoginUseCase } from '@/application/session/LoginUseCase'
import type { LogoutUseCase } from '@/application/session/LogoutUseCase'
import type { RestoreSessionUseCase } from '@/application/session/RestoreSessionUseCase'
import type { CancelOrderUseCase } from '@/application/orders/CancelOrderUseCase'
import type { CreateOrderUseCase } from '@/application/orders/CreateOrderUseCase'
import type { GetMyOrdersUseCase } from '@/application/orders/GetMyOrdersUseCase'
import type { CreateProductUseCase } from '@/application/products/CreateProductUseCase'
import type { DeleteProductUseCase } from '@/application/products/DeleteProductUseCase'
import type { GetProductsUseCase } from '@/application/products/GetProductsUseCase'
import type { ToggleProductAvailabilityUseCase } from '@/application/products/ToggleProductAvailabilityUseCase'
import type { UpdateProductUseCase } from '@/application/products/UpdateProductUseCase'

export interface AppDependencies {
  readonly apiBaseUrl: string
  readonly login: LoginUseCase
  readonly logout: LogoutUseCase
  readonly restoreSession: RestoreSessionUseCase
  readonly getProducts: GetProductsUseCase
  readonly createProduct: CreateProductUseCase
  readonly updateProduct: UpdateProductUseCase
  readonly deleteProduct: DeleteProductUseCase
  readonly toggleProductAvailability: ToggleProductAvailabilityUseCase
  readonly getMyOrders: GetMyOrdersUseCase
  readonly createOrder: CreateOrderUseCase
  readonly cancelOrder: CancelOrderUseCase
  readonly getCustomers: GetCustomersUseCase
  readonly createCustomer: CreateCustomerUseCase
  readonly updateCustomer: UpdateCustomerUseCase
  readonly deleteCustomer: DeleteCustomerUseCase
}
