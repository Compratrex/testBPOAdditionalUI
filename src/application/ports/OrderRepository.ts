import type { Order, OrderLineDraft } from '@/domain/orders/Order'
import type { PagedResult } from './PagedResult'

export interface OrderRepository {
  listMine(page: number, pageSize: number): Promise<PagedResult<Order>>
  create(items: readonly OrderLineDraft[]): Promise<string>
  cancel(orderId: string): Promise<void>
}
