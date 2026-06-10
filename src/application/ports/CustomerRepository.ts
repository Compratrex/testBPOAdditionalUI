import type { Customer, CustomerDraft } from '@/domain/customers/Customer'
import type { PagedResult } from './PagedResult'

export interface CustomerRepository {
  list(page: number, pageSize: number): Promise<PagedResult<Customer>>
  create(customer: CustomerDraft): Promise<string>
  update(customer: Customer): Promise<void>
  delete(customerId: string): Promise<void>
}
