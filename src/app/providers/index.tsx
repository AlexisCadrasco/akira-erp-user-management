import type { ReactNode } from 'react'
import { QueryProvider } from './QueryProvider'
import { SessionProvider } from './SessionProvider'

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <QueryProvider>
        {children}
      </QueryProvider>
    </SessionProvider>
  )
}
