"use client"

import { CheckCircle } from "lucide-react"

const VALUES = [
  "Authentic products only",
  "Competitive pricing",
  "Free shipping on orders over $50",
  "Easy returns within 30 days",
  "Expert customer support",
  "Secure payment options",
]

export default function ValueProposition() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose TechHub?</h2>
              <p className="text-muted-foreground text-lg">
                We're committed to delivering the best mobile and tech experience with unmatched service and quality.
              </p>
            </div>

            <div className="grid gap-4">
              {VALUES.map((value, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl overflow-hidden">
              <img
                src="/store-interior-with-smartphones.jpg"
                alt="TechHub store interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
