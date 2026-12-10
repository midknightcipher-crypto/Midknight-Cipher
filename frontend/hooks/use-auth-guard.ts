import { useAuthStore } from '@/stores/auth-store'
import { useAuthModal } from './use-auth-modal'

export function useAuthGuard() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const openModal = useAuthModal((state) => state.openModal)

  const requireAuth = (callback?: () => void) => {
    if (isAuthenticated) {
      callback?.()
      return true
    }
    openModal('email-login', callback)
    return false
  }

  return { isAuthenticated, requireAuth }
}
