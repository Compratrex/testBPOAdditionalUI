import type { OrderRepository } from '../ports/OrderRepository'

export class CancelOrderUseCase {
  private readonly orderRepository: OrderRepository

  constructor(orderRepository: OrderRepository) {
    this.orderRepository = orderRepository
  }

  execute(orderId: string): Promise<void> {
    return this.orderRepository.cancel(orderId)
  }
}
