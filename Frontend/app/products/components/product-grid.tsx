"use client"

import { ShoppingCart, Star, Heart } from "lucide-react"
import { useState, useEffect } from "react"
import { useCart } from "@/hooks/use-cart"
import Link from "next/link"

interface Product {
  id: number
  name: string
  category: string
  price: number
  rating: number
  reviews: number
  image: string
  inStock: boolean
}

interface ProductGridProps {
  products: Product[]
}

export default function ProductGrid({ products }: ProductGridProps) {
  const { addToCart } = useCart()
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set())
  const [wishlist, setWishlist] = useState<Set<number>>(new Set())

  useEffect(() => {
    const saved = localStorage.getItem("wishlist")
    if (saved) {
      const items = JSON.parse(saved)
      setWishlist(new Set(items.map((item: any) => item.id)))
    }
  }, [])

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      category: product.category,
    })

    setAddedItems((prev) => new Set(prev).add(product.id))
    setTimeout(() => {
      setAddedItems((prev) => {
        const newSet = new Set(prev)
        newSet.delete(product.id)
        return newSet
      })
    }, 2000)
  }

  const toggleWishlist = (product: Product) => {
    const saved = localStorage.getItem("wishlist") || "[]"
    let items = JSON.parse(saved)

    if (wishlist.has(product.id)) {
      items = items.filter((item: any) => item.id !== product.id)
      setWishlist((prev) => {
        const newSet = new Set(prev)
        newSet.delete(product.id)
        return newSet
      })
    } else {
      items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
      })
      setWishlist((prev) => new Set(prev).add(product.id))
    }

    localStorage.setItem("wishlist", JSON.stringify(items))
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary transition duration-300 hover:shadow-lg"
        >
          {/* Image */}
          {/* <Link href={`/products/${product.id}`} 
          className="block relative h-56 overflow-hidden bg-muted"> */}
             <div 
          className="block relative h-56 overflow-hidden bg-muted">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
            />
            {!product.inStock && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="text-white font-semibold">Out of Stock</span>
              </div>
            )}

            {/* Wishlist Button */}
            <button
              onClick={(e) => {
                e.preventDefault()
                toggleWishlist(product)
              }}
              className="absolute top-2 right-2 p-2 bg-background rounded-full shadow-lg hover:bg-muted transition"
            >
              <Heart
                className={`w-5 h-5 ${
                  wishlist.has(product.id) ? "fill-destructive text-destructive" : "text-foreground"
                }`}
              />
            </button>
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            <p className="text-xs font-semibold text-primary uppercase tracking-wider">{product.category}</p>
            <Link href={`/products/${product.id}`} className="block hover:text-primary transition">
              <h3 className="font-bold text-foreground text-balance line-clamp-2">{product.name}</h3>
            </Link>

            {/* Rating */}
            <div className="flex items-center gap-1">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${
                      i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">({product.reviews})</span>
            </div>

            {/* Price and Button */}
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="font-bold text-lg text-foreground">${product.price}</span>
              <button
                onClick={() => handleAddToCart(product)}
                disabled={!product.inStock}
                className={`p-2 rounded-lg transition ${
                  addedItems.has(product.id)
                    ? "bg-accent text-accent-foreground"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <ShoppingCart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
