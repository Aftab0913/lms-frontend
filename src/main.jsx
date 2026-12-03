import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AppContextProvider } from './context/AppContext.jsx'
import { ClerkProvider } from '@clerk/clerk-react'
import { AuthFallbackProvider, ClerkAuthProvider } from './context/AuthContext.jsx'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY
const isClerkConfigured = PUBLISHABLE_KEY &&
  PUBLISHABLE_KEY.startsWith('pk_') &&
  !PUBLISHABLE_KEY.includes('Publishable Key')

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    {isClerkConfigured ? (
      <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
        <ClerkAuthProvider>
          <AppContextProvider>
            <App />
          </AppContextProvider>
        </ClerkAuthProvider>
      </ClerkProvider>
    ) : (
      <AuthFallbackProvider>
        <AppContextProvider>
          <App />
        </AppContextProvider>
      </AuthFallbackProvider>
    )}
  </BrowserRouter>,
)
