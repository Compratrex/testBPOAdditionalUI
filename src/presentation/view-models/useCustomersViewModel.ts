import { reactive } from 'vue'
import type { Customer, CustomerDraft } from '@/domain/customers/Customer'
import { useDependencies } from './useDependencies'
import { toDisplayError } from './viewModelErrors'

interface CustomerState {
  isLoading: boolean
  error: string | null
  customers: readonly Customer[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

export function useCustomersViewModel() {
  const dependencies = useDependencies()
  const state = reactive<CustomerState>({
    isLoading: false,
    error: null,
    customers: [],
    page: 1,
    pageSize: 50,
    totalCount: 0,
    totalPages: 0,
  })

  async function loadCustomers(page = state.page) {
    state.isLoading = true
    state.error = null

    try {
      const customers = await dependencies.getCustomers.execute(page, state.pageSize)
      state.customers = customers.items
      state.page = customers.page
      state.totalCount = customers.totalCount
      state.totalPages = customers.totalPages
    } catch (error) {
      state.error = toDisplayError(error)
    } finally {
      state.isLoading = false
    }
  }

  async function registerCustomer(customer: CustomerDraft) {
    state.error = null

    try {
      await dependencies.createCustomer.execute(customer)
      await loadCustomers()
    } catch (error) {
      state.error = toDisplayError(error)
    }
  }

  async function updateCustomer(customer: Customer) {
    state.error = null

    try {
      await dependencies.updateCustomer.execute(customer)
      await loadCustomers()
    } catch (error) {
      state.error = toDisplayError(error)
    }
  }

  async function deleteCustomer(customer: Customer) {
    state.error = null

    try {
      await dependencies.deleteCustomer.execute(customer.id)
      await loadCustomers()
    } catch (error) {
      state.error = toDisplayError(error)
    }
  }

  async function goToPage(page: number) {
    await loadCustomers(page)
  }

  function reset() {
    state.customers = []
    state.error = null
    state.isLoading = false
    state.page = 1
    state.totalCount = 0
    state.totalPages = 0
  }

  return {
    state,
    loadCustomers,
    registerCustomer,
    updateCustomer,
    deleteCustomer,
    goToPage,
    reset,
  }
}
