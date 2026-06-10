import type { OrderRepository } from '@/application/ports/OrderRepository'
import type { PagedResult } from '@/application/ports/PagedResult'
import type { Order, OrderItem, OrderLineDraft, OrderStatus } from '@/domain/orders/Order'
import type { FetchHttpClient } from '../http/FetchHttpClient'
import { mapOrderStatusFromBackend } from './backendEnumMappers'

interface CreatedIdDto {
  readonly id: string
}

interface OrderDto {
  readonly id: string
  readonly status: number | OrderStatus
  readonly totalAmount: number
  readonly items: readonly OrderItem[]
  readonly version: number
}

export class HttpOrderRepository implements OrderRepository {
  private readonly httpClient: FetchHttpClient

  constructor(httpClient: FetchHttpClient) {
    this.httpClient = httpClient
  }

  async listMine(page: number, pageSize: number): Promise<PagedResult<Order>> {
    const searchParams = new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
    })
    const orders = await this.httpClient.get<PagedResult<OrderDto>>(`/api/orders/my?${searchParams}`)

    return {
      ...orders,
      items: orders.items.map(toOrder),
    }
  }

  async create(items: readonly OrderLineDraft[]): Promise<string> {
    const response = await this.httpClient.post<CreatedIdDto>('/api/orders', { items })

    return response.id
  }

  cancel(orderId: string): Promise<void> {
    return this.httpClient.post<void>(`/api/orders/${orderId}/cancel`)
  }
}

function toOrder(order: OrderDto): Order {
  return {
    ...order,
    status: mapOrderStatusFromBackend(order.status),
  }
}
