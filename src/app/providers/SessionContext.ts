import { createContext } from 'react'

export interface SessionState {
  currentUser: { id: string; name: string } | null;
  role: string | null;
  permissions: string[];
}

export const SessionContext = createContext<SessionState | undefined>(undefined)
