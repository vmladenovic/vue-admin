// Utilities
import { defineStore } from 'pinia'
import {User} from '@/models/user.ts'

export const useAppStore = defineStore('app', {
  state: () => ({
    user: new User(),
  }),
  actions: {
    setUser(user: User) {
      this.user = user
    }
  }
})
