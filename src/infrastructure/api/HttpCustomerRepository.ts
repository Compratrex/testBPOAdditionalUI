import type { CustomerRepository } from '@/application/ports/CustomerRepository'
import type { PagedResult } from '@/application/ports/PagedResult'
import type { Customer, CustomerDraft } from '@/domain/customers/Customer'
import type { PermissionCode } from '@/domain/permissions/PermissionCode'
import type { FetchHttpClient } from '../http/FetchHttpClient'
import { mapPermissionFromBackend, mapPermissionToBackend } from './backendEnumMappers'

interface CreatedIdDto {
  readonly id: string
}

interface CustomerDto {
  readonly id: string
  readonly email: string
  readonly fullName: string
  readonly legalAddress: string
  readonly permissions: readonly (number | PermissionCode)[]
  readonly version: number
}

export class HttpCustomerRepository implements CustomerRepository {
  private readonly httpClient: FetchHttpClient

  constructor(httpClient: FetchHttpClient) {
    this.httpClient = httpClient
  }

  async list(page: number, pageSize: number): Promise<PagedResult<Customer>> {
    const searchParams = new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
    })
    const customers = await this.httpClient.get<PagedResult<CustomerDto>>(`/api/customers?${searchParams}`)

    return {
      ...customers,
      items: customers.items.map(toCustomer),
    }
  }

  async create(customer: CustomerDraft): Promise<string> {
    const response = await this.httpClient.post<CreatedIdDto>('/api/customers', {
      ...customer,
      permissions: customer.permissions.map(mapPermissionToBackend),
    })

    return response.id
  }

  update(customer: Customer): Promise<void> {
    return this.httpClient.put(`/api/customers/${customer.id}`, {
      fullName: customer.fullName,
      legalAddress: customer.legalAddress,
      permissions: customer.permissions.map(mapPermissionToBackend),
      version: customer.version,
    })
  }

  delete(customerId: string): Promise<void> {
    return this.httpClient.delete(`/api/customers/${customerId}`)
  }
}

function toCustomer(customer: CustomerDto): Customer {
  return {
    ...customer,
    permissions: customer.permissions.map(mapPermissionFromBackend),
  }
}
