import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/shared/design-system/tokens.css'
import App from './App.tsx'
import { AppProvider } from '@/app/providers'

async function enableMocking() {
  if (!import.meta.env.DEV) {
    return
  }
  const { worker } = await import('./mocks/browser')
  return worker.start({ onUnhandledRequest: 'bypass' })
}

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppProvider>
        <App />
      </AppProvider>
    </StrictMode>,
  )
})
