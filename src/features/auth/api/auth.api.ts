import { api } from '@/shared/lib/axios'
import { type LoginCredentials, type AuthResponse, type User } from '../types/auth.types'

export const authApi = {
  login: (credentials: LoginCredentials) =>
    api.post<AuthResponse>('/auth/login', credentials).then((res) => res.data),

  logout: () =>
    api.post('/auth/logout').then((res) => res.data),

  me: () =>
    api.get<User>('/auth/me').then((res) => res.data),
}
