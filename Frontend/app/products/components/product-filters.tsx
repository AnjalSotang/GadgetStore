"use client"

import { ChevronDown } from "lucide-react"
import { useState } from "react"

interface ProductFiltersProps {
  selectedCategory: string | null
  onCategoryChange: (category: string | null) => void
  selectedBrand: string | null
  onBrandChange: (brand: string | null) => void
  priceRange: [number, number]
  onPriceChange: (range: [number, number]) => void
  inStockOnly: boolean
  onInStockChange: (value: boolean) => void
}

const CATEGORIES = ["Phones", "Accessories"]
const BRANDS = ["Premium", "Standard", "Budget"]

export default function ProductFilters({
  selectedCategory,
  onCategoryChange,
  selectedBrand,
  onBrandChange,
  priceRange,
  onPriceChange,
  inStockOnly,
  onInStockChange,
}: ProductFiltersProps) {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    brand: true,
    price: true,
    stock: true,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  return (
    <div className="lg:col-span-1 space-y-6">
      {/* Category Filter */}
      <div className="bg-card rounded-lg border border-border p-6">
        <button
          onClick={() => toggleSection("category")}
          className="w-full flex items-center justify-between font-semibold text-foreground mb-4"
        >
          Category
          <ChevronDown className={`w-4 h-4 transition ${expandedSections.category ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.category && (
          <div className="space-y-3">
            {CATEGORIES.map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === cat}
                  onChange={() => onCategoryChange(selectedCategory === cat ? null : cat)}
                  className="w-4 h-4 text-primary rounded"
                />
                <span className="text-foreground">{cat}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brand Filter */}
      <div className="bg-card rounded-lg border border-border p-6">
        <button
          onClick={() => toggleSection("brand")}
          className="w-full flex items-center justify-between font-semibold text-foreground mb-4"
        >
          Brand
          <ChevronDown className={`w-4 h-4 transition ${expandedSections.brand ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.brand && (
          <div className="space-y-3">
            {BRANDS.map((brand) => (
              <label key={brand} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="brand"
                  checked={selectedBrand === brand}
                  onChange={() => onBrandChange(selectedBrand === brand ? null : brand)}
                  className="w-4 h-4 text-primary rounded"
                />
                <span className="text-foreground">{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Filter */}
      <div className="bg-card rounded-lg border border-border p-6">
        <button
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between font-semibold text-foreground mb-4"
        >
          Price Range
          <ChevronDown className={`w-4 h-4 transition ${expandedSections.price ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.price && (
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="text-xs text-muted-foreground">Min</label>
                <input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) => {
                    const newMin = Math.min(Number(e.target.value), priceRange[1])
                    onPriceChange([newMin, priceRange[1]])
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-muted-foreground">Max</label>
                <input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) => {
                    const newMax = Math.max(Number(e.target.value), priceRange[0])
                    onPriceChange([priceRange[0], newMax])
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[1]}
              onChange={(e) => onPriceChange([priceRange[0], Number(e.target.value)])}
              className="w-full"
            />
            <p className="text-sm text-foreground">
              ${priceRange[0]} - ${priceRange[1]}
            </p>
          </div>
        )}
      </div>

      {/* Stock Filter */}
      <div className="bg-card rounded-lg border border-border p-6">
        <button
          onClick={() => toggleSection("stock")}
          className="w-full flex items-center justify-between font-semibold text-foreground mb-4"
        >
          Availability
          <ChevronDown className={`w-4 h-4 transition ${expandedSections.stock ? "rotate-180" : ""}`} />
        </button>
        {expandedSections.stock && (
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => onInStockChange(e.target.checked)}
              className="w-4 h-4 text-primary rounded"
            />
            <span className="text-foreground">In Stock Only</span>
          </label>
        )}
      </div>
    </div>
  )
}
