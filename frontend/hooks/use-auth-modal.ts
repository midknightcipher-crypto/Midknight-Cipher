import { create } from 'zustand'

type AuthMode = 'email-login' | 'phone-login' | 'register'

interface AuthModalState {
  isOpen: boolean
  mode: AuthMode
  callback: (() => void) | null
  openModal: (mode?: AuthMode, callback?: () => void) => void
  closeModal: () => void
}

export const useAuthModal = create<AuthModalState>((set) => ({
  isOpen: false,
  mode: 'email-login',
  callback: null,

  openModal: (mode = 'email-login', callback) => set({ isOpen: true, mode, callback }),
  closeModal: () => set({ isOpen: false, callback: null }),
}))
