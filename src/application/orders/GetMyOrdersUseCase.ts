import type { OrderRepository } from '../ports/OrderRepository'
import type { Order } from '@/domain/orders/Order'
import type { PagedResult } from '../ports/PagedResult'

export class GetMyOrdersUseCase {
  private readonly orderRepository: OrderRepository

  constructor(orderRepository: OrderRepository) {
    this.orderRepository = orderRepository
  }

  execute(page = 1, pageSize = 50): Promise<PagedResult<Order>> {
    return this.orderRepository.listMine(page, pageSize)
  }
}
