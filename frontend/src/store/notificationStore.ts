import { create } from 'zustand'

interface NotificationState {
  isOpen: boolean
  unreadCount: number
  setOpen: (isOpen: boolean) => void
  setUnreadCount: (count: number) => void
}

export const useNotificationStore = create<NotificationState>((set) => ({
  isOpen: false,
  unreadCount: 0,
  setOpen: (isOpen: boolean) => set({ isOpen }),
  setUnreadCount: (count: number) => set({ unreadCount: count }),
}))
