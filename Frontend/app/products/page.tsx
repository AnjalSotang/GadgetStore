"use client"

import { useState, useMemo } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

import { Search } from "lucide-react"
import ProductFilters from "./components/product-filters"
import ProductGrid from "./components/product-grid"

const ALL_PRODUCTS = [
  {
    id: 1,
    name: "Pro Max Ultra",
    category: "Phones",
    price: 999,
    rating: 4.8,
    reviews: 128,
    image: "/placeholder.svg?key=yatce",
    inStock: true,
    brand: "Premium",
  },
  {
    id: 2,
    name: "Galaxy Edge",
    category: "Phones",
    price: 799,
    rating: 4.6,
    reviews: 95,
    image: "/placeholder.svg?key=4cx3y",
    inStock: true,
    brand: "Premium",
  },
  {
    id: 3,
    name: "Pixel Pro",
    category: "Phones",
    price: 699,
    rating: 4.7,
    reviews: 112,
    image: "/placeholder.svg?key=sr1em",
    inStock: true,
    brand: "Standard",
  },
  {
    id: 4,
    name: "Compact Plus",
    category: "Phones",
    price: 499,
    rating: 4.5,
    reviews: 78,
    image: "/placeholder.svg?key=824jr",
    inStock: true,
    brand: "Budget",
  },
  {
    id: 5,
    name: "Wireless Buds Pro",
    category: "Accessories",
    price: 199,
    rating: 4.6,
    reviews: 85,
    image: "/placeholder.svg?key=a844p",
    inStock: true,
    brand: "Premium",
  },
  {
    id: 6,
    name: "Ultra Fast Charger",
    category: "Accessories",
    price: 49,
    rating: 4.9,
    reviews: 312,
    image: "/placeholder.svg?key=b844q",
    inStock: true,
    brand: "Standard",
  },
  {
    id: 7,
    name: "Premium Screen Protector",
    category: "Accessories",
    price: 29,
    rating: 4.7,
    reviews: 156,
    image: "/placeholder.svg?key=c844r",
    inStock: true,
    brand: "Standard",
  },
  {
    id: 8,
    name: "Leather Case Set",
    category: "Accessories",
    price: 39,
    rating: 4.4,
    reviews: 89,
    image: "/placeholder.svg?key=d844s",
    inStock: true,
    brand: "Budget",
  },
  {
    id: 9,
    name: "Wireless Charger Pad",
    category: "Accessories",
    price: 59,
    rating: 4.8,
    reviews: 203,
    image: "/placeholder.svg?key=e844t",
    inStock: true,
    brand: "Premium",
  },
  {
    id: 10,
    name: "Screen Repair Kit",
    category: "Accessories",
    price: 79,
    rating: 4.3,
    reviews: 67,
    image: "/placeholder.svg?key=f844u",
    inStock: false,
    brand: "Standard",
  },
]

type SortOption = "relevance" | "price-low" | "price-high" | "rating" | "newest"

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000])
  const [inStockOnly, setInStockOnly] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>("relevance")

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let results = ALL_PRODUCTS

    // Search filter
    if (searchQuery) {
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Category filter
    if (selectedCategory) {
      results = results.filter((p) => p.category === selectedCategory)
    }

    // Brand filter
    if (selectedBrand) {
      results = results.filter((p) => p.brand === selectedBrand)
    }

    // Price filter
    results = results.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])

    // Stock filter
    if (inStockOnly) {
      results = results.filter((p) => p.inStock)
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        results.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        results.sort((a, b) => b.price - a.price)
        break
      case "rating":
        results.sort((a, b) => b.rating - a.rating)
        break
      case "newest":
        results.reverse()
        break
      default:
        break
    }

    return results
  }, [searchQuery, selectedCategory, selectedBrand, priceRange, inStockOnly, sortBy])

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Products Section */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Shop Our Collection</h1>
            <p className="text-muted-foreground">Discover premium mobile phones, accessories, and tech solutions</p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <ProductFilters
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedBrand={selectedBrand}
              onBrandChange={setSelectedBrand}
              priceRange={priceRange}
              onPriceChange={setPriceRange}
              inStockOnly={inStockOnly}
              onInStockChange={setInStockOnly}
            />

            {/* Products Grid */}
            <div className="lg:col-span-3 space-y-6">
              {/* Sort Controls */}
              <div className="flex justify-between items-center">
                <p className="text-muted-foreground">Showing {filteredProducts.length} products</p>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="relevance">Sort by: Relevance</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="newest">Newest</option>
                </select>
              </div>

              {/* Products */}
              {filteredProducts.length > 0 ? (
                <ProductGrid products={filteredProducts} />
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">No products found matching your criteria.</p>
                  <button
                    onClick={() => {
                      setSearchQuery("")
                      setSelectedCategory(null)
                      setSelectedBrand(null)
                      setPriceRange([0, 1000])
                      setInStockOnly(false)
                    }}
                    className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
