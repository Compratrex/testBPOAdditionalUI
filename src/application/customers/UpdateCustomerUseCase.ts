import type { CustomerRepository } from '../ports/CustomerRepository'
import type { Customer } from '@/domain/customers/Customer'

export class UpdateCustomerUseCase {
  private readonly customerRepository: CustomerRepository

  constructor(customerRepository: CustomerRepository) {
    this.customerRepository = customerRepository
  }

  execute(customer: Customer): Promise<void> {
    return this.customerRepository.update({
      ...customer,
      fullName: customer.fullName.trim(),
      legalAddress: customer.legalAddress.trim(),
    })
  }
}
