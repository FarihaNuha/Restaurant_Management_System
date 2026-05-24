import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import useAuthStore from '@/store/authStore'
import { authApi } from '@/api/auth.api'

export default function AuthProvider({ children }) {
  const { isAuthenticated, setAuth, logout } = useAuthStore()

  const { isLoading } = useQuery({
    queryKey: ['auth-user'],
    queryFn: async () => {
      const { data } = await authApi.me()
      return data.data
    },
    enabled: isAuthenticated,
    retry: false,
    meta: { skipAuthRedirect: true },
    onSuccess: (user) => {
      const tokens = {
        accessToken: localStorage.getItem('accessToken'),
        refreshToken: localStorage.getItem('refreshToken'),
      }
      if (tokens.accessToken) {
        setAuth(user, tokens)
      }
    },
    onError: () => {
      logout()
    },
  })

  return children
}
