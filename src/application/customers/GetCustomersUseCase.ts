import type { CustomerRepository } from '../ports/CustomerRepository'
import type { Customer } from '@/domain/customers/Customer'
import type { PagedResult } from '../ports/PagedResult'

export class GetCustomersUseCase {
  private readonly customerRepository: CustomerRepository

  constructor(customerRepository: CustomerRepository) {
    this.customerRepository = customerRepository
  }

  execute(page = 1, pageSize = 50): Promise<PagedResult<Customer>> {
    return this.customerRepository.list(page, pageSize)
  }
}
