import { create } from 'zustand'
import type { UserRole, UserStatus } from '../types'

interface UserState {
  searchTerm: string;
  roleFilter: UserRole | 'ALL';
  statusFilter: UserStatus | 'ALL';
  setSearchTerm: (term: string) => void;
  setRoleFilter: (role: UserRole | 'ALL') => void;
  setStatusFilter: (status: UserStatus | 'ALL') => void;
  resetFilters: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  searchTerm: '',
  roleFilter: 'ALL',
  statusFilter: 'ALL',
  setSearchTerm: (term) => set({ searchTerm: term }),
  setRoleFilter: (role) => set({ roleFilter: role }),
  setStatusFilter: (status) => set({ statusFilter: status }),
  resetFilters: () => set({ searchTerm: '', roleFilter: 'ALL', statusFilter: 'ALL' }),
}))
