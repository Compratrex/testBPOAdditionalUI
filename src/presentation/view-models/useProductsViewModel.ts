import { reactive } from 'vue'
import type { Product, ProductDraft } from '@/domain/products/Product'
import { useDependencies } from './useDependencies'
import { toDisplayError } from './viewModelErrors'

interface ProductState {
  isLoading: boolean
  error: string | null
  products: readonly Product[]
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
  onlyAvailable: boolean
}

export function useProductsViewModel() {
  const dependencies = useDependencies()
  const state = reactive<ProductState>({
    isLoading: false,
    error: null,
    products: [],
    page: 1,
    pageSize: 50,
    totalCount: 0,
    totalPages: 0,
    onlyAvailable: true,
  })

  async function loadProducts(onlyAvailable = state.onlyAvailable, page = state.page) {
    state.isLoading = true
    state.error = null
    state.onlyAvailable = onlyAvailable

    try {
      const products = await dependencies.getProducts.execute(onlyAvailable, page, state.pageSize)
      state.products = products.items
      state.page = products.page
      state.totalCount = products.totalCount
      state.totalPages = products.totalPages
    } catch (error) {
      state.error = toDisplayError(error)
    } finally {
      state.isLoading = false
    }
  }

  async function createProduct(product: ProductDraft) {
    state.error = null

    try {
      await dependencies.createProduct.execute(product)
      await loadProducts()
    } catch (error) {
      state.error = toDisplayError(error)
    }
  }

  async function toggleAvailability(product: Product) {
    state.error = null

    try {
      await dependencies.toggleProductAvailability.execute(product)
      await loadProducts()
    } catch (error) {
      state.error = toDisplayError(error)
    }
  }

  async function updateProduct(product: Product) {
    state.error = null

    try {
      await dependencies.updateProduct.execute(product)
      await loadProducts()
    } catch (error) {
      state.error = toDisplayError(error)
    }
  }

  async function deleteProduct(product: Product) {
    state.error = null

    try {
      await dependencies.deleteProduct.execute(product.id)
      await loadProducts()
    } catch (error) {
      state.error = toDisplayError(error)
    }
  }

  async function goToPage(page: number) {
    await loadProducts(state.onlyAvailable, page)
  }

  function reset() {
    state.products = []
    state.error = null
    state.isLoading = false
    state.page = 1
    state.totalCount = 0
    state.totalPages = 0
    state.onlyAvailable = true
  }

  return {
    state,
    loadProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    toggleAvailability,
    goToPage,
    reset,
  }
}
