"use client"

import FeaturedProducts from "@/components/featured-products"
import Footer from "@/components/footer"
import Hero from "@/components/hero"
import Navigation from "@/components/navigation"
import RepairServices from "@/components/repair-services"
import ValueProposition from "@/components/value-proposition"


export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <FeaturedProducts />
      <ValueProposition />
      <RepairServices />
      <Footer />
    </main>
  )
}
