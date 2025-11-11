"use client"

import { Wrench, Clock, Shield, Users } from "lucide-react"
import Link from "next/link"

const REPAIR_SERVICES = [
  {
    icon: Wrench,
    title: "Screen Replacement",
    description: "Professional display repairs for all phone models",
  },
  {
    icon: Clock,
    title: "Quick Service",
    description: "Same-day repairs on most services",
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    description: "12-month warranty on all repairs",
  },
  {
    icon: Users,
    title: "Expert Technicians",
    description: "Certified professionals with years of experience",
  },
]

export default function RepairServices() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Professional Repair Services</h2>
          <p className="text-muted-foreground text-lg">Expert technicians ready to fix your devices</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {REPAIR_SERVICES.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="bg-card p-6 rounded-xl border border-border hover:border-primary transition duration-300 text-center space-y-4"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-foreground">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </div>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-8 md:p-12 text-center space-y-6">
          <h3 className="text-2xl md:text-3xl font-bold text-primary-foreground">Need Your Device Fixed?</h3>
          <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto">
            Bring your device to our service center or book an appointment online. We'll have you back in action in no
            time.
          </p>
          <Link
            href="/repair"
            className="inline-block px-8 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:opacity-90 transition"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </section>
  )
}
