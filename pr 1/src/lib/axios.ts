import axios from 'axios'
import { getAuthState, setAuthState } from '../store/auth'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true
})

api.interceptors.request.use((config) => {
  const state = getAuthState()
  if (state?.accessToken) {
    config.headers = config.headers ?? {}
    config.headers['Authorization'] = `Bearer ${state.accessToken}`
  }
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      setAuthState({ user: null, accessToken: null })
    }
    return Promise.reject(err)
  }
)

export default api
