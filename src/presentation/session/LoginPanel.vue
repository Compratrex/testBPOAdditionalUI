<script setup lang="ts">
import { reactive } from 'vue'

defineProps<{
  error: string | null
  isLoading: boolean
}>()

const emit = defineEmits<{
  submit: [credentials: { email: string; password: string }]
}>()

const form = reactive({
  email: '',
  password: '',
})

function submit() {
  if (!form.email || !form.password) {
    return
  }

  emit('submit', {
    email: form.email,
    password: form.password,
  })
}
</script>

<template>
  <q-form class="login-panel" @submit.prevent.stop="submit">
    <q-input
      id="login-email"
      v-model.trim="form.email"
      autocomplete="username"
      :disable="isLoading"
      label="Email"
      lazy-rules
      outlined
      :rules="[(value) => Boolean(value) || 'Email is required']"
      type="email"
    />

    <q-input
      id="login-password"
      v-model="form.password"
      autocomplete="current-password"
      :disable="isLoading"
      label="Password"
      lazy-rules
      outlined
      :rules="[(value) => Boolean(value) || 'Password is required']"
      type="password"
    />

    <q-btn
      color="primary"
      icon="login"
      label="Sign in"
      :loading="isLoading"
      no-caps
      type="submit"
      unelevated
    />

    <q-banner v-if="error" class="bg-red-1 text-negative rounded-borders" dense>
      {{ error }}
    </q-banner>
  </q-form>
</template>

<style scoped>
.login-panel {
  display: grid;
  gap: 14px;
}
</style>
