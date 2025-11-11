"use client"

import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary-foreground/10 rounded-full">
              <p className="text-sm font-semibold text-primary-foreground">Welcome to TechHub</p>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground text-balance leading-tight">
              Your Ultimate Mobile & Tech Destination
            </h1>
            <p className="text-lg text-primary-foreground/90 text-balance">
              Shop the latest smartphones, premium accessories, and get expert repair services all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90 transition"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/repair"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-foreground/20 text-primary-foreground font-semibold rounded-lg hover:bg-primary-foreground/30 transition"
              >
                Book Repair
              </Link>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative h-64 md:h-96">
            <div className="absolute inset-0 bg-primary-foreground/5 rounded-2xl overflow-hidden">
              <img src="/modern-smartphone-display.jpg" alt="Featured smartphone" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full filter blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full filter blur-3xl -z-10"></div>
    </section>
  )
}
