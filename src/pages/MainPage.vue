<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import type { SessionViewModel } from '@/presentation/view-models/useSessionViewModel'
import AppShell from '@/presentation/layout/AppShell.vue'
import CustomersWorkspace from '@/presentation/workspaces/CustomersWorkspace.vue'
import OrdersWorkspace from '@/presentation/workspaces/OrdersWorkspace.vue'
import ProductWorkspace from '@/presentation/workspaces/ProductWorkspace.vue'
import { useCustomersViewModel } from '@/presentation/view-models/useCustomersViewModel'
import { useOrdersViewModel } from '@/presentation/view-models/useOrdersViewModel'
import { useProductsViewModel } from '@/presentation/view-models/useProductsViewModel'

type Workspace = 'products' | 'orders' | 'customers'

const props = defineProps<{
  sessionViewModel: SessionViewModel
}>()

const emit = defineEmits<{
  logout: []
}>()

const activeWorkspace = ref<Workspace>('products')
const products = useProductsViewModel()
const orders = useOrdersViewModel()
const customers = useCustomersViewModel()

const session = computed(() => props.sessionViewModel)
const canManageCustomers = computed(() => session.value.hasPermission('CustomersManage'))
const canManageProducts = computed(() => session.value.hasPermission('ProductsManage'))
const canCreateOrders = computed(() => session.value.hasPermission('OrdersCreate'))

function selectWorkspace(workspace: Workspace) {
  if (workspace === 'customers' && !canManageCustomers.value) {
    return
  }

  activeWorkspace.value = workspace
}

async function refreshVisibleWorkspace() {
  if (!session.value.state.isAuthenticated) {
    return
  }

  if (activeWorkspace.value === 'products') {
    await products.loadProducts(!canManageProducts.value, products.state.page)
  }

  if (activeWorkspace.value === 'orders') {
    await Promise.all([
      orders.loadOrders(orders.state.page),
      products.loadProducts(true, products.state.page),
    ])
  }

  if (activeWorkspace.value === 'customers') {
    await customers.loadCustomers()
  }
}

function logout() {
  products.reset()
  orders.reset()
  customers.reset()
  emit('logout')
}

onMounted(refreshVisibleWorkspace)
watch(activeWorkspace, refreshVisibleWorkspace)
watch(
  () => session.value.state.isAuthenticated,
  async (isAuthenticated) => {
    if (isAuthenticated) {
      await refreshVisibleWorkspace()
      return
    }

    products.reset()
    orders.reset()
    customers.reset()
  },
)
watch(canManageCustomers, (canManage) => {
  if (!canManage && activeWorkspace.value === 'customers') {
    activeWorkspace.value = 'products'
  }
})
</script>

<template>
  <AppShell
    :active-workspace="activeWorkspace"
    :api-base-url="session.apiBaseUrl"
    :can-manage-customers="canManageCustomers"
    :session="session.state.session"
    @logout="logout"
    @select-workspace="selectWorkspace"
  >
    <ProductWorkspace
      v-if="activeWorkspace === 'products'"
      :can-manage="canManageProducts"
      :error="products.state.error"
      :is-authenticated="session.state.isAuthenticated"
      :is-loading="products.state.isLoading"
      :page="products.state.page"
      :page-size="products.state.pageSize"
      :products="products.state.products"
      :total-count="products.state.totalCount"
      :total-pages="products.state.totalPages"
      @create-product="products.createProduct"
      @delete-product="products.deleteProduct"
      @page-change="products.goToPage"
      @refresh="products.loadProducts(!canManageProducts, products.state.page)"
      @toggle-availability="products.toggleAvailability"
      @update-product="products.updateProduct"
    />

    <OrdersWorkspace
      v-else-if="activeWorkspace === 'orders'"
      :can-create="canCreateOrders"
      :error="orders.state.error"
      :is-authenticated="session.state.isAuthenticated"
      :is-loading="orders.state.isLoading"
      :orders="orders.state.orders"
      :page="orders.state.page"
      :page-size="orders.state.pageSize"
      :products="products.state.products"
      :total-count="orders.state.totalCount"
      :total-pages="orders.state.totalPages"
      @cancel-order="orders.cancelOrder"
      @create-order="orders.createOrder"
      @page-change="orders.goToPage"
      @refresh="orders.loadOrders"
    />

    <CustomersWorkspace
      v-else
      :can-manage="canManageCustomers"
      :customers="customers.state.customers"
      :error="customers.state.error"
      :is-authenticated="session.state.isAuthenticated"
      :is-loading="customers.state.isLoading"
      :page="customers.state.page"
      :page-size="customers.state.pageSize"
      :total-count="customers.state.totalCount"
      :total-pages="customers.state.totalPages"
      @delete-customer="customers.deleteCustomer"
      @page-change="customers.goToPage"
      @refresh="customers.loadCustomers"
      @register-customer="customers.registerCustomer"
      @update-customer="customers.updateCustomer"
    />
  </AppShell>
</template>
