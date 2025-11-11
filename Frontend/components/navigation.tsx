"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ShoppingCart, Heart, Search, LogOut, UserIcon } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { useAuth } from "@/hooks/use-auth"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [wishlistCount, setWishlistCount] = useState(0)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const { cart } = useCart()
  const { user, logout } = useAuth()

  useEffect(() => {
    // Check localStorage for wishlist
    const saved = localStorage.getItem("wishlist")
    if (saved) {
      setWishlistCount(JSON.parse(saved).length)
    }
  }, [])

  const handleLogout = () => {
    logout()
    setIsUserMenuOpen(false)
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">T</span>
            </div>
            <span className="font-bold text-lg text-foreground hidden sm:inline">TechHub</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-foreground hover:text-primary transition">
              Products
            </Link>
            <Link href="/repair" className="text-foreground hover:text-primary transition">
              Repair
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition">
              Contact
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-lg transition hidden sm:flex">
              <Search className="w-5 h-5 text-foreground" />
            </button>

            <Link href="/wishlist" className="relative p-2 hover:bg-muted rounded-lg transition">
              <Heart className="w-5 h-5 text-foreground" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-accent rounded-full text-xs text-accent-foreground flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link href="/cart" className="relative p-2 hover:bg-muted rounded-lg transition">
              <ShoppingCart className="w-5 h-5 text-foreground" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-primary rounded-full text-xs text-primary-foreground flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Account Dropdown */}
            {user ? (
              <div className="relative group">
                <button className="p-2 hover:bg-muted rounded-lg transition flex items-center gap-2">
                  <UserIcon className="w-5 h-5 text-foreground" />
                  <span className="text-sm text-foreground hidden sm:inline">{user.firstName}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-card rounded-lg border border-border shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link href="/account" className="block px-4 py-2 hover:bg-muted first:rounded-t-lg">
                    My Account
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-muted text-red-600 flex items-center gap-2 last:rounded-b-lg"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="hidden sm:inline px-4 py-2 text-foreground hover:bg-muted rounded-lg transition text-sm"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-sm font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 hover:bg-muted rounded-lg transition">
              {isOpen ? <X className="w-5 h-5 text-foreground" /> : <Menu className="w-5 h-5 text-foreground" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/products" className="block px-4 py-2 hover:bg-muted rounded-lg transition">
              Products
            </Link>
            <Link href="/repair" className="block px-4 py-2 hover:bg-muted rounded-lg transition">
              Repair
            </Link>
            <Link href="/about" className="block px-4 py-2 hover:bg-muted rounded-lg transition">
              About
            </Link>
            <Link href="/contact" className="block px-4 py-2 hover:bg-muted rounded-lg transition">
              Contact
            </Link>
            {/* Mobile Auth Links */}
            {user ? (
              <div className="flex flex-col">
                <Link href="/account" className="block px-4 py-2 hover:bg-muted rounded-lg transition">
                  My Account
                </Link>
                <button
                  onClick={handleLogout}
                  className="block px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col">
                <Link href="/login" className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg transition">
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="block px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
