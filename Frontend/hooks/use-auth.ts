"use client"

import { useState, useEffect, useCallback } from "react"

interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  password?: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize auth state from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const signup = useCallback((email: string, password: string, firstName: string, lastName: string) => {
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    if (users.some((u: User) => u.email === email)) {
      return { success: false, error: "Email already registered" }
    }

    const newUser = {
      id: `user-${Date.now()}`,
      email,
      password, // Note: In production, hash passwords!
      firstName,
      lastName,
    }

    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))
    localStorage.setItem("currentUser", JSON.stringify(newUser))
    setUser(newUser)
    return { success: true }
  }, [])

  const login = useCallback((email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]")
    const foundUser = users.find((u: User) => u.email === email && u.password === password)

    if (!foundUser) {
      return { success: false, error: "Invalid email or password" }
    }

    localStorage.setItem("currentUser", JSON.stringify(foundUser))
    setUser(foundUser)
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem("currentUser")
    setUser(null)
  }, [])

  return {
    user,
    isLoading,
    signup,
    login,
    logout,
    isAuthenticated: !!user,
  }
}
