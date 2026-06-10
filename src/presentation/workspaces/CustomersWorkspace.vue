<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { Customer, CustomerDraft } from '@/domain/customers/Customer'
import type { PermissionCode } from '@/domain/permissions/PermissionCode'
import { defaultCustomerPermissions } from '@/domain/permissions/PermissionCode'

defineProps<{
  canManage: boolean
  customers: readonly Customer[]
  error: string | null
  isAuthenticated: boolean
  isLoading: boolean
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}>()

const emit = defineEmits<{
  deleteCustomer: [customer: Customer]
  pageChange: [page: number]
  refresh: []
  registerCustomer: [customer: CustomerDraft]
  updateCustomer: [customer: Customer]
}>()

interface CustomerFormDraft {
  email: string
  fullName: string
  legalAddress: string
  permissions: PermissionCode[]
}

const permissionOptions = [...defaultCustomerPermissions]
const draft = reactive<CustomerFormDraft>({
  email: '',
  fullName: '',
  legalAddress: '',
  permissions: [...defaultCustomerPermissions],
})
const editingCustomerId = ref<string | null>(null)
const editingCustomerVersion = ref(0)

function submitCustomer() {
  if (editingCustomerId.value) {
    emit('updateCustomer', {
      id: editingCustomerId.value,
      email: draft.email,
      fullName: draft.fullName,
      legalAddress: draft.legalAddress,
      permissions: [...draft.permissions],
      version: editingCustomerVersion.value,
    })
  } else {
    const customer: CustomerDraft = { ...draft, permissions: [...draft.permissions] }
    emit('registerCustomer', customer)
  }

  resetDraft()
}

function editCustomer(customer: Customer) {
  editingCustomerId.value = customer.id
  editingCustomerVersion.value = customer.version
  draft.email = customer.email
  draft.fullName = customer.fullName
  draft.legalAddress = customer.legalAddress
  draft.permissions = [...customer.permissions]
}

function resetDraft() {
  editingCustomerId.value = null
  editingCustomerVersion.value = 0
  draft.email = ''
  draft.fullName = ''
  draft.legalAddress = ''
  draft.permissions = [...defaultCustomerPermissions]
}
</script>

<template>
  <section class="workspace">
    <div class="workspace-top">
      <div>
        <h1>Customers</h1>
        <p class="muted">Customer accounts and assigned permissions.</p>
      </div>
      <button class="button" :disabled="!isAuthenticated || isLoading" type="button" @click="$emit('refresh')">
        Refresh
      </button>
    </div>

    <form v-if="canManage" class="customer-form panel" @submit.prevent="submitCustomer">
      <div class="field">
        <label for="customer-email">Email</label>
        <input id="customer-email" v-model="draft.email" :disabled="!!editingCustomerId" required type="email" />
      </div>
      <div class="field">
        <label for="customer-name">Full name</label>
        <input id="customer-name" v-model="draft.fullName" required maxlength="200" />
      </div>
      <div class="field">
        <label for="customer-address">Legal address</label>
        <input id="customer-address" v-model="draft.legalAddress" required maxlength="500" />
      </div>
      <div class="field permissions-field">
        <span class="field-label">Permissions</span>
        <label v-for="permission in permissionOptions" :key="permission" class="checkbox-option">
          <input v-model="draft.permissions" :value="permission" type="checkbox" />
          <span>{{ permission }}</span>
        </label>
      </div>
      <div class="form-actions">
        <button class="button primary" type="submit">
          {{ editingCustomerId ? 'Update customer' : 'Register customer' }}
        </button>
        <button v-if="editingCustomerId" class="button ghost" type="button" @click="resetDraft">
          Cancel
        </button>
      </div>
    </form>

    <p v-if="error" class="error-text">{{ error }}</p>

    <div class="panel">
      <div class="panel-header">
        <h2 class="panel-title">Accounts</h2>
        <span class="tag">{{ totalCount }} rows</span>
      </div>

      <div v-if="customers.length === 0" class="empty-state">
        {{ isAuthenticated ? 'No customers loaded.' : 'Sign in to load customers.' }}
      </div>

      <div v-else class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Address</th>
              <th>Permissions</th>
              <th v-if="canManage">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="customer in customers" :key="customer.id">
              <td>{{ customer.fullName }}</td>
              <td>{{ customer.email }}</td>
              <td>{{ customer.legalAddress }}</td>
              <td>
                <ul class="inline-list">
                  <li v-for="permission in customer.permissions" :key="permission" class="tag">
                    {{ permission }}
                  </li>
                </ul>
              </td>
              <td v-if="canManage">
                <div class="row-actions">
                  <button class="button ghost" type="button" @click="editCustomer(customer)">
                    Edit
                  </button>
                  <button class="button danger" type="button" @click="$emit('deleteCustomer', customer)">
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

.customer-form {
  display: grid;
  grid-template-columns: repeat(3, minmax(160px, 1fr));
  gap: 12px;
  align-items: end;
  padding: 14px;
}

.permissions-field,
.form-actions {
  align-self: stretch;
}

.form-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

@media (max-width: 980px) {
  .customer-form {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 640px) {
  .workspace-top,
  .customer-form {
    display: grid;
    grid-template-columns: 1fr;
  }
}
</style>
