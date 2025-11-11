"use client"

import { useState, useEffect, useCallback } from "react"

export interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  category?: string
}

export interface Order {
  id: string
  orderNumber: string
  date: string
  status: "pending" | "processing" | "shipped" | "delivered"
  total: number
  items: CartItem[]
  shippingInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
    address: string
    city: string
    state: string
    zipCode: string
    country: string
  }
}

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    const savedOrders = localStorage.getItem("orders")
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    }
    setIsLoading(false)
  }, [])

  // Save to localStorage whenever cart changes
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("cart", JSON.stringify(cart))
    }
  }, [cart, isLoading])

  // Save orders to localStorage
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("orders", JSON.stringify(orders))
    }
  }, [orders, isLoading])

  const addToCart = useCallback((item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id)
      if (existing) {
        return prev.map((p) => (p.id === item.id ? { ...p, quantity: p.quantity + (item.quantity || 1) } : p))
      }
      return [...prev, { ...item, quantity: item.quantity || 1 }]
    })
  }, [])

  const removeFromCart = useCallback((itemId: number) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId))
  }, [])

  const updateQuantity = useCallback(
    (itemId: number, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(itemId)
        return
      }
      setCart((prev) => prev.map((item) => (item.id === itemId ? { ...item, quantity } : item)))
    },
    [removeFromCart],
  )

  const placeOrder = useCallback((orderData: Order) => {
    setOrders((prev) => [...prev, orderData])
    setCart([])
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return {
    cart,
    cartCount,
    orders,
    isLoading,
    addToCart,
    removeFromCart,
    updateQuantity,
    placeOrder,
    clearCart,
  }
}
