import { createContext, useContext } from 'react'
import { useAuth as useClerkAuth, useClerk, useUser as useClerkUser } from '@clerk/clerk-react'

const AuthContext = createContext({
  isConfigured: false,
  user: null,
  getToken: async () => null,
  openSignIn: () => {},
})

export const useAppAuth = () => useContext(AuthContext)

export const AuthFallbackProvider = ({ children }) => (
  <AuthContext.Provider value={{
    isConfigured: false,
    user: null,
    getToken: async () => null,
    openSignIn: () => window.alert('Authentication is not configured. Add VITE_CLERK_PUBLISHABLE_KEY to enable sign-in.'),
  }}>
    {children}
  </AuthContext.Provider>
)

export const ClerkAuthProvider = ({ children }) => {
  const clerk = useClerk()
  const { getToken } = useClerkAuth()
  const { user } = useClerkUser()

  return (
    <AuthContext.Provider value={{
      isConfigured: true,
      user,
      getToken,
      openSignIn: () => clerk.openSignIn(),
    }}>
      {children}
    </AuthContext.Provider>
  )
}
