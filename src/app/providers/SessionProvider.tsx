import type { ReactNode } from 'react'
import { SessionContext } from './SessionContext'

export function SessionProvider({ children }: { children: ReactNode }) {
  // Minimal session state for Phase 1 infrastructure
  const session = {
    currentUser: { id: '1', name: 'Admin User' },
    role: 'ADMIN',
    permissions: ['all']
  }

  return (
    <SessionContext.Provider value={session}>
      {children}
    </SessionContext.Provider>
  )
}


