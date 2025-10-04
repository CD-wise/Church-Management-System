"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import type { User } from "@supabase/supabase-js"
import { supabase } from "@/lib/supabase"

interface AuthContextType {
  user: User | null
  isAdmin: boolean
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Simple admin check function to avoid circular imports
const simpleAdminCheck = async (userId: string): Promise<boolean> => {
  try {
    const { data, error } = await supabase.from("admins").select("id").eq("user_id", userId).maybeSingle()

    if (error) {
      console.error("Simple admin check error:", error)
      return false
    }

    return !!data
  } catch (error) {
    console.error("Error in simple admin check:", error)
    return false
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession()

        setUser(session?.user ?? null)

        if (session?.user) {
          const adminStatus = await simpleAdminCheck(session.user.id)
          setIsAdmin(adminStatus)
        } else {
          setIsAdmin(false)
        }
      } catch (error) {
        console.error("Error getting initial session:", error)
        setUser(null)
        setIsAdmin(false)
      } finally {
        setLoading(false)
      }
    }

    getInitialSession()

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setUser(session?.user ?? null)

      if (session?.user) {
        try {
          const adminStatus = await simpleAdminCheck(session.user.id)
          setIsAdmin(adminStatus)
        } catch (error) {
          console.error("Error checking admin status on auth change:", error)
          setIsAdmin(false)
        }
      } else {
        setIsAdmin(false)
      }

      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      if (data.user) {
        const adminStatus = await simpleAdminCheck(data.user.id)
        setIsAdmin(adminStatus)

        if (!adminStatus) {
          await supabase.auth.signOut()
          throw new Error("Access denied. Admin privileges required.")
        }
      }
    } catch (error) {
      console.error("Login error:", error)
      throw error
    }
  }

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error

      setUser(null)
      setIsAdmin(false)
    } catch (error) {
      console.error("Logout error:", error)
      throw error
    }
  }

  const value = {
    user,
    isAdmin,
    loading,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
