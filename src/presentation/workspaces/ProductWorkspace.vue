<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { Product, ProductDraft } from '@/domain/products/Product'
import { formatMoney } from '../formatters/money'

defineProps<{
  canManage: boolean
  error: string | null
  isAuthenticated: boolean
  isLoading: boolean
  page: number
  pageSize: number
  products: readonly Product[]
  totalCount: number
  totalPages: number
}>()

const emit = defineEmits<{
  createProduct: [product: ProductDraft]
  deleteProduct: [product: Product]
  pageChange: [page: number]
  refresh: []
  toggleAvailability: [product: Product]
  updateProduct: [product: Product]
}>()

interface ProductFormDraft {
  sku: string
  name: string
  description: string | null
  price: number
}

const draft = reactive<ProductFormDraft>({
  sku: '',
  name: '',
  description: null,
  price: 0,
})
const editingProductId = ref<string | null>(null)
const editingProductVersion = ref(0)
const editingProductAvailability = ref(true)

function submitProduct() {
  if (editingProductId.value) {
    emit('updateProduct', {
      id: editingProductId.value,
      sku: draft.sku,
      name: draft.name,
      description: draft.description,
      price: draft.price,
      isAvailable: editingProductAvailability.value,
      version: editingProductVersion.value,
    })
  } else {
    const product: ProductDraft = { ...draft }
    emit('createProduct', product)
  }

  resetDraft()
}

function editProduct(product: Product) {
  editingProductId.value = product.id
  editingProductVersion.value = product.version
  editingProductAvailability.value = product.isAvailable
  draft.sku = product.sku
  draft.name = product.name
  draft.description = product.description
  draft.price = product.price
}

function resetDraft() {
  editingProductId.value = null
  editingProductVersion.value = 0
  editingProductAvailability.value = true
  draft.sku = ''
  draft.name = ''
  draft.description = null
  draft.price = 0
}
</script>

<template>
  <section class="workspace">
    <div class="workspace-top">
      <div>
        <h1>Products</h1>
        <p class="muted">Catalog state from the wholesale API.</p>
      </div>
      <button class="button" :disabled="!isAuthenticated || isLoading" type="button" @click="$emit('refresh')">
        Refresh
      </button>
    </div>

    <form v-if="canManage" class="product-form panel" @submit.prevent="submitProduct">
      <div class="field">
        <label for="product-sku">SKU</label>
        <input id="product-sku" v-model="draft.sku" required maxlength="64" />
      </div>
      <div class="field">
        <label for="product-name">Name</label>
        <input id="product-name" v-model="draft.name" required maxlength="200" />
      </div>
      <div class="field">
        <label for="product-price">Price</label>
        <input id="product-price" v-model.number="draft.price" min="0.01" step="0.01" type="number" />
      </div>
      <div class="field wide">
        <label for="product-description">Description</label>
        <input id="product-description" v-model="draft.description" maxlength="1000" />
      </div>
      <div class="form-actions">
        <button class="button primary" type="submit">
          {{ editingProductId ? 'Update product' : 'Create product' }}
        </button>
        <button v-if="editingProductId" class="button ghost" type="button" @click="resetDraft">
          Cancel
        </button>
      </div>
    </form>

    <p v-if="error" class="error-text">{{ error }}</p>

    <div class="panel">
      <div class="panel-header">
        <h2 class="panel-title">Catalog</h2>
        <span class="tag">{{ totalCount }} rows</span>
      </div>

      <div v-if="products.length === 0" class="empty-state">
        {{ isAuthenticated ? 'No products loaded.' : 'Sign in to load products.' }}
      </div>

      <div v-else class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Name</th>
              <th>Price</th>
              <th>Status</th>
              <th v-if="canManage">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in products" :key="product.id">
              <td>{{ product.sku }}</td>
              <td>
                <strong>{{ product.name }}</strong>
                <p v-if="product.description" class="description">{{ product.description }}</p>
              </td>
              <td>{{ formatMoney(product.price) }}</td>
              <td>
                <span class="tag" :class="product.isAvailable ? 'good' : 'danger'">
                  {{ product.isAvailable ? 'Available' : 'Hidden' }}
                </span>
              </td>
              <td v-if="canManage">
                <div class="row-actions">
                  <button class="button ghost" type="button" @click="editProduct(product)">
                    Edit
                  </button>
                  <button class="button ghost" type="button" @click="$emit('toggleAvailability', product)">
                    {{ product.isAvailable ? 'Hide' : 'Show' }}
                  </button>
                  <button class="button danger" type="button" @click="$emit('deleteProduct', product)">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="totalPages > 1" class="pagination">
        <button class="button ghost" :disabled="page <= 1 || isLoading" type="button" @click="$emit('pageChange', page - 1)">
          Previous
        </button>
        <span class="muted">Page {{ page }} of {{ totalPages }} · {{ pageSize }} per page</span>
        <button class="button ghost" :disabled="page >= totalPages || isLoading" type="button" @click="$emit('pageChange', page + 1)">
          Next
        </button>
      </div>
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

h1 {
  margin: 0;
  font-size: 1.55rem;
}

.workspace-top p {
  margin: 4px 0 0;
}

.product-form {
  display: grid;
  grid-template-columns: repeat(4, minmax(130px, 1fr)) auto;
  gap: 12px;
  align-items: end;
  padding: 14px;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.description {
  max-width: 520px;
  margin: 4px 0 0;
  color: #66716b;
  font-size: 0.86rem;
}

@media (max-width: 1100px) {
  .product-form {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .workspace-top {
    display: grid;
  }

  .product-form {
    grid-template-columns: 1fr;
  }
}
</style>
