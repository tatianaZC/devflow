import { useQuery } from '@tanstack/react-query'
import { authApi } from '../api/auth.api'

export function useCurrentUser() {
  return useQuery({
    queryKey: ['auth', 'me'],
    queryFn: authApi.me,
    enabled: !!localStorage.getItem('devflow-token'),
    retry: false,
  })
}
