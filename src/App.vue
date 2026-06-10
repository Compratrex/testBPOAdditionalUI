<script setup lang="ts">
import { onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSessionViewModel } from './presentation/view-models/useSessionViewModel'

const route = useRoute()
const router = useRouter()
const session = useSessionViewModel()

function redirectBySession() {
  if (session.state.isAuthenticated && route.name === 'login') {
    void router.replace({ name: 'workspace' })
    return
  }

  if (!session.state.isAuthenticated && route.name !== 'login') {
    void router.replace({ name: 'login' })
  }
}

async function login(email: string, password: string) {
  await session.login(email, password)
  if (session.state.isAuthenticated) {
    await router.replace({ name: 'workspace' })
  }
}

async function logout() {
  session.logout()
  await router.replace({ name: 'login' })
}

onMounted(() => {
  session.restore()
  redirectBySession()
})

watch(() => session.state.isAuthenticated, redirectBySession)
watch(() => route.name, redirectBySession)
</script>

<template>
  <router-view v-slot="{ Component }">
    <component
      :is="Component"
      :session-view-model="session"
      @login="login"
      @logout="logout"
    />
  </router-view>
</template>
