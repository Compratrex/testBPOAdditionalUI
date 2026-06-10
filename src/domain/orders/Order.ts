export type OrderStatus = 'PendingPayment' | 'Paid' | 'Cancelled'

export interface OrderItem {
  readonly productId: string
  readonly productName: string
  readonly unitPrice: number
  readonly quantity: number
  readonly lineTotal: number
}

export interface Order {
  readonly id: string
  readonly status: OrderStatus
  readonly totalAmount: number
  readonly items: readonly OrderItem[]
  readonly version: number
}

export interface OrderLineDraft {
  readonly productId: string
  readonly quantity: number
}

export function canCancel(order: Order): boolean {
  return order.status === 'PendingPayment'
}
