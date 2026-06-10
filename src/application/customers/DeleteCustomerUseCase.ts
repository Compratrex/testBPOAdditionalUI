import type { CustomerRepository } from '../ports/CustomerRepository'

export class DeleteCustomerUseCase {
  private readonly customerRepository: CustomerRepository

  constructor(customerRepository: CustomerRepository) {
    this.customerRepository = customerRepository
  }

  execute(customerId: string): Promise<void> {
    return this.customerRepository.delete(customerId)
  }
}
