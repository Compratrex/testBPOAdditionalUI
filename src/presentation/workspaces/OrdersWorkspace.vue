<script setup lang="ts">
import { computed, reactive } from 'vue'
import type { Order, OrderLineDraft } from '@/domain/orders/Order'
import { canCancel } from '@/domain/orders/Order'
import type { Product } from '@/domain/products/Product'
import { canBeOrdered } from '@/domain/products/Product'
import { formatMoney } from '../formatters/money'

const props = defineProps<{
  canCreate: boolean
  error: string | null
  isAuthenticated: boolean
  isLoading: boolean
  orders: readonly Order[]
  page: number
  pageSize: number
  products: readonly Product[]
  totalCount: number
  totalPages: number
}>()

const emit = defineEmits<{
  cancelOrder: [orderId: string]
  createOrder: [items: readonly OrderLineDraft[]]
  pageChange: [page: number]
  refresh: []
}>()

const draft = reactive({
  productId: '',
  quantity: 1,
})

const availableProducts = computed(() => props.products.filter(canBeOrdered))

function submitOrder() {
  const item: OrderLineDraft = { productId: draft.productId, quantity: draft.quantity }
  emit('createOrder', [item])
  draft.productId = ''
  draft.quantity = 1
}
</script>

<template>
  <section class="workspace">
    <div class="workspace-top">
      <div>
        <h1>Orders</h1>
        <p class="muted">Personal order history and pending cancellations.</p>
      </div>
      <button class="button" :disabled="!isAuthenticated || isLoading" type="button" @click="$emit('refresh')">
        Refresh
      </button>
    </div>

    <form v-if="canCreate" class="order-form panel" @submit.prevent="submitOrder">
      <div class="field">
        <label for="order-product">Product</label>
        <select id="order-product" v-model="draft.productId" required>
          <option value="" disabled>Select product</option>
          <option v-for="product in availableProducts" :key="product.id" :value="product.id">
            {{ product.name }} - {{ formatMoney(product.price) }}
          </option>
        </select>
      </div>

      <div class="field quantity-field">
        <label for="order-quantity">Quantity</label>
        <input id="order-quantity" v-model.number="draft.quantity" min="1" step="1" type="number" />
      </div>

      <button class="button primary" type="submit">Create order</button>
    </form>

    <p v-if="error" class="error-text">{{ error }}</p>

    <div class="orders-grid">
      <article v-for="order in orders" :key="order.id" class="order-card panel">
        <header>
          <div>
            <h2>{{ order.id.slice(0, 8) }}</h2>
            <p>{{ formatMoney(order.totalAmount) }}</p>
          </div>
          <span
            class="tag"
            :class="{
              good: order.status === 'Paid',
              warning: order.status === 'PendingPayment',
              danger: order.status === 'Cancelled',
            }"
          >
            {{ order.status }}
          </span>
        </header>

        <ul class="order-lines">
          <li v-for="item in order.items" :key="`${order.id}-${item.productId}`">
            <span>{{ item.productName }}</span>
            <strong>{{ item.quantity }} x {{ formatMoney(item.unitPrice) }}</strong>
          </li>
        </ul>

        <button
          class="button danger"
          :disabled="!canCancel(order)"
          type="button"
          @click="$emit('cancelOrder', order.id)"
        >
          Cancel
        </button>
      </article>
    </div>

    <div v-if="orders.length === 0" class="empty-state panel">
      {{ isAuthenticated ? 'No orders loaded.' : 'Sign in to load orders.' }}
    </div>

    <div v-if="totalPages > 1" class="pagination panel">
      <button class="button ghost" :disabled="page <= 1 || isLoading" type="button" @click="$emit('pageChange', page - 1)">
        Previous
      </button>
      <span class="muted">Page {{ page }} of {{ totalPages }} · {{ totalCount }} orders · {{ pageSize }} per page</span>
      <button class="button ghost" :disabled="page >= totalPages || isLoading" type="button" @click="$emit('pageChange', page + 1)">
        Next
      </button>
    </div>
  </section>
</template>

<style scoped>
.workspace {
  display: grid;
  gap: 18px;
}

.workspace-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}

h1,
h2 {
  margin: 0;
}

h1 {
  font-size: 1.55rem;
}

.workspace-top p {
  margin: 4px 0 0;
}

.order-form {
  display: grid;
  grid-template-columns: minmax(220px, 1fr) 120px auto;
  gap: 12px;
  align-items: end;
  padding: 14px;
}

.orders-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 14px;
}

.order-card {
  display: grid;
  gap: 16px;
  padding: 16px;
}

.order-card header {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.order-card h2 {
  font-size: 1rem;
}

.order-card header p {
  margin: 4px 0 0;
  font-weight: 850;
}

.order-lines {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.order-lines li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: #46524c;
}

@media (max-width: 700px) {
  .workspace-top,
  .order-form {
    display: grid;
    grid-template-columns: 1fr;
  }

  .quantity-field {
    max-width: none;
  }
}
</style>
