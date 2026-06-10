import { computed, reactive } from 'vue'
import type { PermissionCode } from '@/domain/permissions/PermissionCode'
import type { Session } from '@/domain/session/Session'
import { hasPermission as sessionHasPermission } from '@/domain/session/Session'
import { useDependencies } from './useDependencies'
import { toDisplayError } from './viewModelErrors'

interface SessionState {
  readonly isAuthenticated: boolean
  isLoading: boolean
  error: string | null
  session: Session | null
}

export function useSessionViewModel() {
  const dependencies = useDependencies()
  const state = reactive<SessionState>({
    isAuthenticated: false,
    isLoading: false,
    error: null,
    session: null,
  })

  const isAuthenticated = computed(() => state.session !== null)

  async function login(email: string, password: string) {
    state.isLoading = true
    state.error = null

    try {
      state.session = await dependencies.login.execute({ email, password })
    } catch (error) {
      state.session = null
      state.error = toDisplayError(error)
    } finally {
      state.isLoading = false
    }
  }

  function restore() {
    state.session = dependencies.restoreSession.execute()
    state.error = null
  }

  function logout() {
    dependencies.logout.execute()
    state.session = null
    state.error = null
  }

  function hasPermission(permission: PermissionCode): boolean {
    return sessionHasPermission(state.session, permission)
  }

  return {
    apiBaseUrl: dependencies.apiBaseUrl,
    state: reactive({
      get isAuthenticated() {
        return isAuthenticated.value
      },
      get isLoading() {
        return state.isLoading
      },
      set isLoading(value: boolean) {
        state.isLoading = value
      },
      get error() {
        return state.error
      },
      set error(value: string | null) {
        state.error = value
      },
      get session() {
        return state.session
      },
      set session(value: Session | null) {
        state.session = value
      },
    }),
    login,
    restore,
    logout,
    hasPermission,
  }
}

export type SessionViewModel = ReturnType<typeof useSessionViewModel>
