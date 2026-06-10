import type { OrderRepository } from '../ports/OrderRepository'
import type { OrderLineDraft } from '@/domain/orders/Order'

export class CreateOrderUseCase {
  private readonly orderRepository: OrderRepository

  constructor(orderRepository: OrderRepository) {
    this.orderRepository = orderRepository
  }

  execute(items: readonly OrderLineDraft[]): Promise<string> {
    const normalizedItems = items
      .filter((item) => item.productId && item.quantity > 0)
      .map((item) => ({
        productId: item.productId,
        quantity: Math.trunc(item.quantity),
      }))

    return this.orderRepository.create(normalizedItems)
  }
}
