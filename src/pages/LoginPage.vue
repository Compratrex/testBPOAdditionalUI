<script setup lang="ts">
import type { SessionViewModel } from '@/presentation/view-models/useSessionViewModel'
import LoginPanel from '@/presentation/session/LoginPanel.vue'
import heroImage from '@/assets/hero.png'

defineProps<{
  sessionViewModel: SessionViewModel
}>()

defineEmits<{
  login: [email: string, password: string]
}>()
</script>

<template>
  <q-layout view="hHh lpR fFf" class="login-layout">
    <q-page-container>
      <q-page class="login-page">
        <section class="login-stage">
          <div class="login-brand">
            <img :src="heroImage" alt="" class="login-brand-mark" />
            <div>
              <p class="brand-name">Wholesale Platform</p>
              <p class="brand-url">{{ sessionViewModel.apiBaseUrl }}</p>
            </div>
          </div>

          <div class="login-copy">
            <h1>Wholesale Platform</h1>
            <p>Purchasing workspace for catalog, orders, and customer accounts.</p>
          </div>

          <q-card class="login-card" flat bordered>
            <q-card-section>
              <h2>Sign in</h2>
            </q-card-section>

            <q-card-section>
              <LoginPanel
                :error="sessionViewModel.state.error"
                :is-loading="sessionViewModel.state.isLoading"
                @submit="$emit('login', $event.email, $event.password)"
              />
            </q-card-section>
          </q-card>
        </section>
      </q-page>
    </q-page-container>
  </q-layout>
</template>

<style scoped>
.login-layout {
  min-height: 100vh;
  background:
    linear-gradient(135deg, rgba(23, 32, 29, 0.84), rgba(30, 57, 48, 0.74)),
    url("@/assets/hero.png") center / cover;
}

.login-page {
  display: grid;
  min-height: 100vh;
  align-items: center;
  padding: 32px;
}

.login-stage {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(320px, 420px);
  gap: 36px;
  width: min(1120px, 100%);
  margin: 0 auto;
}

.login-brand {
  position: absolute;
  top: 24px;
  left: 32px;
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr);
  gap: 12px;
  align-items: center;
  color: #fff;
}

.login-brand-mark {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.brand-name,
.brand-url {
  margin: 0;
}

.brand-name {
  font-weight: 850;
}

.brand-url {
  max-width: 260px;
  overflow: hidden;
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.82rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.login-copy {
  align-self: end;
  color: #fff;
}

.login-copy h1 {
  max-width: 620px;
  margin: 0;
  font-size: clamp(2.1rem, 6vw, 4.4rem);
  line-height: 0.98;
}

.login-copy p {
  max-width: 520px;
  margin: 18px 0 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 1.05rem;
}

.login-card {
  align-self: center;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.98);
}

.login-card h2 {
  margin: 0;
  color: #17201d;
  font-size: 1.25rem;
}

@media (max-width: 820px) {
  .login-page {
    align-items: end;
    padding: 88px 18px 18px;
  }

  .login-stage {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .login-brand {
    left: 18px;
  }

  .login-copy {
    align-self: auto;
  }
}
</style>
