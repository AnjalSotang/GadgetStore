"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Users, Award, Zap, Heart } from "lucide-react"

export default function About() {
  const team = [
    {
      name: "Ahmad Hassan",
      role: "Founder & CEO",
      image: "/professional-man-portrait.jpg",
    },
    {
      name: "Fatima Al-Mansouri",
      role: "Head of Operations",
      image: "/professional-woman-portrait.jpg",
    },
    {
      name: "Mohammed Al-Dhaheri",
      role: "Technical Lead",
      image: "/tech-professional-man.jpg",
    },
    {
      name: "Sarah Johnson",
      role: "Customer Service Manager",
      image: "/customer-service-professional.jpg",
    },
  ]

  const values = [
    {
      icon: Heart,
      title: "Customer First",
      description: "We prioritize our customers' satisfaction in every decision we make.",
    },
    {
      icon: Award,
      title: "Quality Excellence",
      description: "Premium products and expert repair services backed by our quality guarantee.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Always updating our inventory with the latest mobile technology and trends.",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building lasting relationships with our customers and supporting local tech community.",
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-secondary to-primary/80 text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">About TechHub</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
            Your trusted partner for premium mobile phones, accessories, and professional repair services since 2018.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Our Story</h2>
              <p className="text-foreground/80 mb-4 leading-relaxed">
                TechHub was founded with a simple mission: to provide the best mobile phones, accessories, and repair
                services to our community. What started as a small shop has grown into a trusted destination for tech
                enthusiasts and professionals alike.
              </p>
              <p className="text-foreground/80 mb-4 leading-relaxed">
                Over the years, we've built a reputation for reliability, quality, and exceptional customer service. Our
                expert technicians undergo continuous training to stay updated with the latest mobile technology.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Today, we serve thousands of satisfied customers with genuine products and professional repair services
                that you can trust.
              </p>
            </div>
            <div className="bg-gradient-to-br from-accent/20 to-secondary/20 rounded-lg p-8 md:p-12">
              <img src="/mobile-shop-interior.jpg" alt="TechHub Store" className="w-full rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-balance">Our Core Values</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <div key={idx} className="bg-card rounded-lg p-6 border border-border hover:border-accent transition">
                  <Icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="text-lg font-bold mb-2">{value.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-balance">Meet Our Team</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-card rounded-lg overflow-hidden border border-border hover:border-accent transition"
              >
                <img src={member.image || "/placeholder.svg"} alt={member.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-accent font-medium text-sm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">5K+</div>
              <p className="text-primary-foreground/90">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">2K+</div>
              <p className="text-primary-foreground/90">Products Sold</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">1K+</div>
              <p className="text-primary-foreground/90">Repairs Completed</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">7+</div>
              <p className="text-primary-foreground/90">Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
