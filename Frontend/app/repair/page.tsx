"use client"

import type React from "react"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Wrench, Clock, Shield, Users, MapPin, Phone, Mail, CheckCircle } from "lucide-react"

const REPAIR_SERVICES_LIST = [
  {
    id: 1,
    name: "Screen Replacement",
    description: "Professional display repairs for all phone models with genuine parts",
    price: "99 - 299",
    duration: "1-2 hours",
  },
  {
    id: 2,
    name: "Battery Replacement",
    description: "Battery service to restore your device performance",
    price: "49 - 99",
    duration: "30 minutes",
  },
  {
    id: 3,
    name: "Charging Port Repair",
    description: "Fix charging issues with expert precision",
    price: "59 - 149",
    duration: "45 minutes",
  },
  {
    id: 4,
    name: "Water Damage Repair",
    description: "Comprehensive water damage assessment and repair",
    price: "149 - 399",
    duration: "2-3 days",
  },
  {
    id: 5,
    name: "Back Glass Replacement",
    description: "Back panel replacement service",
    price: "99 - 199",
    duration: "1 hour",
  },
  {
    id: 6,
    name: "Complete Device Repair",
    description: "Multi-part repairs and complete device overhaul",
    price: "199 - 499",
    duration: "3-5 days",
  },
]

export default function RepairPage() {
  const [selectedService, setSelectedService] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    device: "",
    serviceId: "",
    preferredDate: "",
    preferredTime: "",
    description: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleServiceSelect = (serviceId: number) => {
    setSelectedService(serviceId)
    setFormData((prev) => ({ ...prev, serviceId: serviceId.toString() }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: "",
        email: "",
        phone: "",
        device: "",
        serviceId: "",
        preferredDate: "",
        preferredTime: "",
        description: "",
      })
      setSelectedService(null)
    }, 3000)
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary to-secondary py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground">Professional Repair Services</h1>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Expert technicians ready to fix your devices with quality parts and warranty guarantee
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg">
              Select a service below or book a free diagnostic consultation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {REPAIR_SERVICES_LIST.map((service) => (
              <button
                key={service.id}
                onClick={() => handleServiceSelect(service.id)}
                className={`text-left p-6 rounded-xl border-2 transition duration-300 ${
                  selectedService === service.id ? "border-accent bg-accent/5" : "border-border hover:border-primary"
                }`}
              >
                <div className="space-y-3">
                  <h3 className="font-bold text-lg text-foreground">{service.name}</h3>
                  <p className="text-muted-foreground text-sm">{service.description}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <span className="text-primary font-semibold">${service.price}</span>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {service.duration}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-2xl border border-border p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Book Your Appointment</h2>

            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">Booking Confirmed!</h3>
                <p className="text-muted-foreground">We'll contact you shortly to confirm your appointment details.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Contact Information */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Device Model</label>
                    <input
                      type="text"
                      name="device"
                      value={formData.device}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="e.g., iPhone 14 Pro"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Service Required</label>
                  <select
                    name="serviceId"
                    value={formData.serviceId}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select a service</option>
                    {REPAIR_SERVICES_LIST.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name} (${service.price})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Appointment Details */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Preferred Date</label>
                    <input
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Preferred Time</label>
                    <select
                      name="preferredTime"
                      value={formData.preferredTime}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select time</option>
                      <option value="09:00">9:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Describe the Issue</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Please describe the issue with your device..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition"
                >
                  Book Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            Why Choose Our Repair Service?
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "12-Month Warranty", desc: "All repairs covered" },
              { icon: Clock, title: "Same-Day Service", desc: "Most repairs completed same day" },
              { icon: Users, title: "Expert Technicians", desc: "Certified professionals" },
              { icon: Wrench, title: "Genuine Parts", desc: "Original components only" },
            ].map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="text-center space-y-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-bold text-foreground">Visit Us</h3>
              <p className="text-muted-foreground text-sm">123 Tech Street, City, ST 12345</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                <Phone className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-bold text-foreground">Call Us</h3>
              <p className="text-muted-foreground text-sm">+1 (555) 123-4567</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-bold text-foreground">Email</h3>
              <p className="text-muted-foreground text-sm">repair@techhub.com</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
    