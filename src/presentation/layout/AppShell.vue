<script setup lang="ts">
import type { Session } from '@/domain/session/Session'
import heroImage from '@/assets/hero.png'

type Workspace = 'products' | 'orders' | 'customers'

defineProps<{
  activeWorkspace: Workspace
  apiBaseUrl: string
  canManageCustomers: boolean
  session: Session | null
}>()

defineEmits<{
  logout: []
  selectWorkspace: [workspace: Workspace]
}>()
</script>

<template>
  <div class="shell">
    <aside class="sidebar">
      <div class="brand">
        <img :src="heroImage" alt="" class="brand-mark" />
        <div>
          <p class="brand-name">Wholesale Platform</p>
          <p class="brand-url">{{ apiBaseUrl }}</p>
        </div>
      </div>

      <nav class="nav" aria-label="Workspace navigation">
        <button
          class="nav-item"
          :class="{ active: activeWorkspace === 'products' }"
          type="button"
          @click="$emit('selectWorkspace', 'products')"
        >
          <span aria-hidden="true">P</span>
          Products
        </button>
        <button
          class="nav-item"
          :class="{ active: activeWorkspace === 'orders' }"
          type="button"
          @click="$emit('selectWorkspace', 'orders')"
        >
          <span aria-hidden="true">O</span>
          Orders
        </button>
        <button
          class="nav-item"
          :class="{ active: activeWorkspace === 'customers' }"
          :disabled="!canManageCustomers"
          type="button"
          @click="$emit('selectWorkspace', 'customers')"
        >
          <span aria-hidden="true">C</span>
          Customers
        </button>
      </nav>

      <section class="session-box" aria-label="Session">
        <div class="session-summary">
          <p class="session-email">{{ session?.email }}</p>
          <p class="session-role">{{ session?.role }}</p>
          <q-btn
            class="logout-button"
            color="secondary"
            flat
            icon="logout"
            label="Logout"
            no-caps
            type="button"
            @click="$emit('logout')"
          />
        </div>
      </section>
    </aside>

    <main class="content">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.shell {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 280px minmax(0, 1fr);
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
  border-right: 1px solid #dde1d8;
  padding: 22px;
  background: #fbfcf8;
}

.brand {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr);
  gap: 12px;
  align-items: center;
}

.brand-mark {
  width: 46px;
  height: 46px;
  object-fit: contain;
}

.brand-name {
  margin: 0;
  color: #17201d;
  font-size: 1rem;
  font-weight: 800;
}

.brand-url {
  max-width: 180px;
  margin: 4px 0 0;
  overflow: hidden;
  color: #66716b;
  font-size: 0.78rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.nav {
  display: grid;
  gap: 8px;
}

.nav-item {
  display: grid;
  grid-template-columns: 28px 1fr;
  align-items: center;
  min-height: 42px;
  border: 1px solid transparent;
  border-radius: 6px;
  padding: 7px 10px;
  color: #303b36;
  background: transparent;
  text-align: left;
  font-weight: 750;
}

.nav-item span {
  display: inline-grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border-radius: 50%;
  color: #4e5b54;
  background: #e9ece5;
  font-size: 0.75rem;
}

.nav-item.active {
  border-color: #bfd5c9;
  color: #17412e;
  background: #edf7f2;
}

.nav-item.active span {
  color: #fff;
  background: #2d6a4f;
}

.session-box {
  margin-top: auto;
}

.session-summary {
  display: grid;
  gap: 8px;
}

.session-email,
.session-role {
  margin: 0;
}

.session-email {
  overflow-wrap: anywhere;
  font-weight: 800;
}

.session-role {
  color: #66716b;
  font-size: 0.88rem;
}

.logout-button {
  justify-self: start;
  min-height: 34px;
  padding: 4px 0;
}

.content {
  min-width: 0;
  padding: 24px;
}

@media (max-width: 900px) {
  .shell {
    grid-template-columns: 1fr;
  }

  .sidebar {
    border-right: 0;
    border-bottom: 1px solid #dde1d8;
  }

  .nav {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 620px) {
  .nav {
    grid-template-columns: 1fr;
  }

  .content {
    padding: 16px;
  }
}
</style>
