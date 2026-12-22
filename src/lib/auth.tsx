/* eslint-disable react-refresh/only-export-components -- auth contract, provider and hook are intentionally colocated */
import { createContext, useContext, useState, type ReactNode } from 'react'

/** The UI contract for a future server-backed session. Never derive roles from a form or URL. */
export type PlatformRole = 'patient' | 'practitioner' | 'admin'
export type AuthenticatedUser = { id: string; role: PlatformRole; displayName: string; verified: boolean }
export type AuthOutcome = { ok: true; user: AuthenticatedUser } | { ok: false; message: string }
export type SignInInput = { identifier: string; password: string; portal: PlatformRole }
export interface AuthService {
  signIn(input: SignInInput): Promise<AuthOutcome>
  recover(identifier: string, portal: PlatformRole): Promise<AuthOutcome>
  signOut(): Promise<void>
  currentUser(): Promise<AuthenticatedUser | null>
}

/** Phase 1: deliberate unavailable adapter; it neither checks nor transmits credentials. */
export const unavailableAuthService: AuthService = {
  async signIn() { return { ok: false, message: 'Sign-in is not available yet. Your details were not checked or sent.' } },
  async recover() { return { ok: false, message: 'Password recovery is not available yet. No message was sent.' } },
  async signOut() {},
  async currentUser() { return null },
}

type AuthContextValue = {
  user: AuthenticatedUser | null
  pending: boolean
  signIn: (input: SignInInput) => Promise<AuthOutcome>
  recover: (identifier: string, portal: PlatformRole) => Promise<AuthOutcome>
  signOut: () => Promise<void>
}
const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children, service = unavailableAuthService }: { children: ReactNode; service?: AuthService }) {
  const [user, setUser] = useState<AuthenticatedUser | null>(null)
  const [pending, setPending] = useState(false)
  const signIn = async (input: SignInInput) => {
    setPending(true)
    try {
      const outcome = await service.signIn(input)
      if (outcome.ok) setUser(outcome.user)
      return outcome
    } finally { setPending(false) }
  }
  const recover = async (identifier: string, portal: PlatformRole) => {
    setPending(true)
    try { return await service.recover(identifier, portal) }
    finally { setPending(false) }
  }
  const signOut = async () => { await service.signOut(); setUser(null) }
  return <AuthContext.Provider value={{user,pending,signIn,recover,signOut}}>{children}</AuthContext.Provider>
}
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth requires AuthProvider')
  return context
}
