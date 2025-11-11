"use client"

import { ShoppingCart, Star } from "lucide-react"
import Link from "next/link"

const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: "Pro Max Ultra",
    category: "Smartphone",
    price: 999,
    rating: 4.8,
    reviews: 128,
    image: "/premium-smartphone.jpg",
  },
  {
    id: 2,
    name: "Wireless Buds Pro",
    category: "Accessories",
    price: 199,
    rating: 4.6,
    reviews: 85,
    image: "/wireless-earbuds.png",
  },
  {
    id: 3,
    name: "Ultra Fast Charger",
    category: "Accessories",
    price: 49,
    rating: 4.9,
    reviews: 312,
    image: "/fast-charger.jpg",
  },
  {
    id: 4,
    name: "Premium Screen Protector",
    category: "Accessories",
    price: 29,
    rating: 4.7,
    reviews: 156,
    image: "/screen-protector.png",
  },
]

export default function FeaturedProducts() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Products</h2>
          <p className="text-muted-foreground text-lg">Handpicked selection of our best-selling items</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:border-primary transition duration-300 hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-4 space-y-3">
                <p className="text-xs font-semibold text-primary uppercase tracking-wider">{product.category}</p>
                <h3 className="font-bold text-foreground text-balance line-clamp-2">{product.name}</h3>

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
                  <button className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition">
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function ArrowRight({ className }: { className: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  )
}
