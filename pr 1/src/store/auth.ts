type AuthState = {
  user: { id: string; email: string; roles?: string[] } | null
  accessToken: string | null
}

let state: AuthState = { user: null, accessToken: null }

export function getAuthState() {
  return state
}

export function setAuthState(next: Partial<AuthState>) {
  state = { ...state, ...next }
}

export default function useAuthStore() {
  return {
    get: () => state,
    set: (s: Partial<AuthState>) => setAuthState(s),
  }
}
