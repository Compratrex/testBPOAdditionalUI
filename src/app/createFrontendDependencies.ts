import { CreateCustomerUseCase } from '@/application/customers/CreateCustomerUseCase'
import { DeleteCustomerUseCase } from '@/application/customers/DeleteCustomerUseCase'
import { GetCustomersUseCase } from '@/application/customers/GetCustomersUseCase'
import { UpdateCustomerUseCase } from '@/application/customers/UpdateCustomerUseCase'
import { CancelOrderUseCase } from '@/application/orders/CancelOrderUseCase'
import { CreateOrderUseCase } from '@/application/orders/CreateOrderUseCase'
import { GetMyOrdersUseCase } from '@/application/orders/GetMyOrdersUseCase'
import { CreateProductUseCase } from '@/application/products/CreateProductUseCase'
import { DeleteProductUseCase } from '@/application/products/DeleteProductUseCase'
import { GetProductsUseCase } from '@/application/products/GetProductsUseCase'
import { ToggleProductAvailabilityUseCase } from '@/application/products/ToggleProductAvailabilityUseCase'
import { UpdateProductUseCase } from '@/application/products/UpdateProductUseCase'
import { LoginUseCase } from '@/application/session/LoginUseCase'
import { LogoutUseCase } from '@/application/session/LogoutUseCase'
import { RestoreSessionUseCase } from '@/application/session/RestoreSessionUseCase'
import type { AppDependencies } from './types'
import { BrowserTokenStorage } from '@/infrastructure/auth/BrowserTokenStorage'
import { JwtSessionDecoder } from '@/infrastructure/auth/JwtSessionDecoder'
import { readRuntimeConfig } from '@/infrastructure/config/readRuntimeConfig'
import { FetchHttpClient } from '@/infrastructure/http/FetchHttpClient'
import { HttpAuthGateway } from '@/infrastructure/api/HttpAuthGateway'
import { HttpCustomerRepository } from '@/infrastructure/api/HttpCustomerRepository'
import { HttpOrderRepository } from '@/infrastructure/api/HttpOrderRepository'
import { HttpProductRepository } from '@/infrastructure/api/HttpProductRepository'

export function createFrontendDependencies(): AppDependencies {
  const config = readRuntimeConfig()
  const tokenStorage = new BrowserTokenStorage('wholesale-platform.access-token')
  const sessionDecoder = new JwtSessionDecoder()
  const httpClient = new FetchHttpClient(config.apiBaseUrl, tokenStorage)

  const authGateway = new HttpAuthGateway(httpClient)
  const productRepository = new HttpProductRepository(httpClient)
  const orderRepository = new HttpOrderRepository(httpClient)
  const customerRepository = new HttpCustomerRepository(httpClient)

  return {
    apiBaseUrl: config.apiBaseUrl,
    login: new LoginUseCase(authGateway, tokenStorage, sessionDecoder),
    logout: new LogoutUseCase(tokenStorage),
    restoreSession: new RestoreSessionUseCase(tokenStorage, sessionDecoder),
    getProducts: new GetProductsUseCase(productRepository),
    createProduct: new CreateProductUseCase(productRepository),
    updateProduct: new UpdateProductUseCase(productRepository),
    deleteProduct: new DeleteProductUseCase(productRepository),
    toggleProductAvailability: new ToggleProductAvailabilityUseCase(productRepository),
    getMyOrders: new GetMyOrdersUseCase(orderRepository),
    createOrder: new CreateOrderUseCase(orderRepository),
    cancelOrder: new CancelOrderUseCase(orderRepository),
    getCustomers: new GetCustomersUseCase(customerRepository),
    createCustomer: new CreateCustomerUseCase(customerRepository),
    updateCustomer: new UpdateCustomerUseCase(customerRepository),
    deleteCustomer: new DeleteCustomerUseCase(customerRepository),
  }
}
