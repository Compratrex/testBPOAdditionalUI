import type { CustomerRepository } from '../ports/CustomerRepository'
import type { CustomerDraft } from '@/domain/customers/Customer'

export class CreateCustomerUseCase {
  private readonly customerRepository: CustomerRepository

  constructor(customerRepository: CustomerRepository) {
    this.customerRepository = customerRepository
  }

  execute(customer: CustomerDraft): Promise<string> {
    return this.customerRepository.create({
      ...customer,
      email: customer.email.trim().toLowerCase(),
      fullName: customer.fullName.trim(),
      legalAddress: customer.legalAddress.trim(),
    })
  }
}
