import { reactive } from 'vue'
import type { Order, OrderLineDraft } from '@/domain/orders/Order'
import { useDependencies } from './useDependencies'
import { toDisplayError } from './viewModelErrors'

interface OrderState {
  isLoading: boolean
  error: string | null
  orders: readonly Order[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

export function useOrdersViewModel() {
  const dependencies = useDependencies()
  const state = reactive<OrderState>({
    isLoading: false,
    error: null,
    orders: [],
    page: 1,
    pageSize: 50,
    totalCount: 0,
    totalPages: 0,
  })

  async function loadOrders(page = state.page) {
    state.isLoading = true
    state.error = null

    try {
      const orders = await dependencies.getMyOrders.execute(page, state.pageSize)
      state.orders = orders.items
      state.page = orders.page
      state.totalCount = orders.totalCount
      state.totalPages = orders.totalPages
    } catch (error) {
      state.error = toDisplayError(error)
    } finally {
      state.isLoading = false
    }
  }

  async function createOrder(items: readonly OrderLineDraft[]) {
    state.error = null

    try {
      await dependencies.createOrder.execute(items)
      await loadOrders()
    } catch (error) {
      state.error = toDisplayError(error)
    }
  }

  async function cancelOrder(orderId: string) {
    state.error = null

    try {
      await dependencies.cancelOrder.execute(orderId)
      await loadOrders()
    } catch (error) {
      state.error = toDisplayError(error)
    }
  }

  async function goToPage(page: number) {
    await loadOrders(page)
  }

  function reset() {
    state.orders = []
    state.error = null
    state.isLoading = false
    state.page = 1
    state.totalCount = 0
    state.totalPages = 0
  }

  return {
    state,
    loadOrders,
    createOrder,
    cancelOrder,
    goToPage,
    reset,
  }
}
