"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Lock, CheckCircle, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/hooks/use-auth"

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  category?: string
}

interface Order {
  id: string
  orderNumber: string
  date: string
  status: "pending" | "processing" | "shipped" | "delivered"
  total: number
  items: CartItem[]
  shippingInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
    address: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  userId?: string // Added userId to Order interface
}

type CheckoutStep = "shipping" | "payment" | "confirmation"

export default function CheckoutPage() {
  const router = useRouter()
  const { user } = useAuth() // Import useAuth hook and get user
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [currentStep, setCurrentStep] = useState<CheckoutStep>("shipping")
  const [isLoading, setIsLoading] = useState(true)

  const [shippingData, setShippingData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
  })

  const [paymentData, setPaymentData] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  })

  const [orderNumber, setOrderNumber] = useState("")

  useEffect(() => {
    const savedCart = localStorage.getItem("cart")
    if (!savedCart) {
      console.log("[v0] No cart found, redirecting to cart page")
      router.push("/cart")
    } else {
      const parsedCart = JSON.parse(savedCart)
      if (parsedCart.length === 0) {
        console.log("[v0] Cart is empty, redirecting to cart page")
        router.push("/cart")
      } else {
        setCartItems(parsedCart)
        setIsLoading(false)
      }
    }
  }, [router])

  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setShippingData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target

    // Format card number with spaces
    if (name === "cardNumber") {
      value = value
        .replace(/\s/g, "")
        .replace(/(\d{4})/g, "$1 ")
        .trim()
    }

    // Format expiry date
    if (name === "expiry") {
      value = value
        .replace(/\D/g, "")
        .replace(/(\d{2})(\d)/, "$1/$2")
        .slice(0, 5)
    }

    // Limit CVV to 3-4 digits
    if (name === "cvv") {
      value = value.replace(/\D/g, "").slice(0, 4)
    }

    setPaymentData((prev) => ({ ...prev, [name]: value }))
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Validate shipping data
    if (
      !shippingData.firstName ||
      !shippingData.lastName ||
      !shippingData.email ||
      !shippingData.address ||
      !shippingData.city ||
      !shippingData.zipCode
    ) {
      alert("Please fill in all required fields")
      return
    }
    setCurrentStep("payment")
  }

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Validate payment data
    if (!paymentData.cardName || !paymentData.cardNumber || !paymentData.expiry || !paymentData.cvv) {
      alert("Please fill in all payment fields")
      return
    }

    const newOrderNumber = `ORD-${Date.now()}`
    setOrderNumber(newOrderNumber)

    const order: Order = {
      id: newOrderNumber,
      orderNumber: newOrderNumber,
      date: new Date().toISOString(),
      status: "processing",
      total: subtotal + tax + shipping,
      items: cartItems,
      shippingInfo: shippingData,
      userId: user?.id, // Store user ID with order
    }

    // Save order to localStorage
    const savedOrders = localStorage.getItem("orders")
    const orders = savedOrders ? JSON.parse(savedOrders) : []
    orders.push(order)
    localStorage.setItem("orders", JSON.stringify(orders))

    // Clear cart after order placement
    localStorage.removeItem("cart")
    setCurrentStep("confirmation")
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="py-20 text-center">
          <p className="text-muted-foreground">Loading checkout...</p>
        </div>
        <Footer />
      </main>
    )
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const shipping = subtotal > 50 ? 0 : 10
  const total = subtotal + tax + shipping

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {currentStep === "confirmation" ? (
        // Order Confirmation
        <section className="py-16 md:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6 py-12">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-accent" />
              </div>
              <h1 className="text-4xl font-bold text-foreground">Order Confirmed!</h1>
              <p className="text-muted-foreground text-lg">
                Thank you for your purchase. Your order has been successfully placed.
              </p>

              <div className="bg-card rounded-lg border border-border p-8 space-y-4 text-left">
                <div className="flex justify-between pb-4 border-b border-border">
                  <span className="text-muted-foreground">Order Number</span>
                  <span className="font-bold text-foreground">{orderNumber}</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-border">
                  <span className="text-muted-foreground">Email</span>
                  <span className="text-foreground">{shippingData.email}</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-border">
                  <span className="text-muted-foreground">Estimated Delivery</span>
                  <span className="text-foreground">3-5 Business Days</span>
                </div>
                <div className="flex justify-between pt-4">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
                </div>
              </div>

              <p className="text-muted-foreground">A confirmation email has been sent to {shippingData.email}</p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link
                  href="/products"
                  className="px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition"
                >
                  Continue Shopping
                </Link>
                <Link
                  href="/account"
                  className="px-8 py-3 border border-border text-foreground font-semibold rounded-lg hover:bg-muted transition"
                >
                  View Account
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        // Checkout Form
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Progress Indicator */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      currentStep === "shipping" || currentStep === "payment"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    1
                  </div>
                  <span className="text-sm font-medium text-foreground">Shipping</span>
                  <div className="flex-1 h-1 bg-muted mx-4"></div>
                </div>

                <div className="flex items-center gap-2 flex-1">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      currentStep === "payment"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    2
                  </div>
                  <span className="text-sm font-medium text-foreground">Payment</span>
                  <div className="flex-1 h-1 bg-muted mx-4"></div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm bg-muted text-muted-foreground">
                    3
                  </div>
                  <span className="text-sm font-medium text-foreground">Confirmation</span>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Forms */}
              <div className="lg:col-span-2">
                {currentStep === "shipping" && (
                  <form onSubmit={handleShippingSubmit} className="space-y-6">
                    <div className="bg-card rounded-lg border border-border p-8">
                      <h2 className="text-2xl font-bold text-foreground mb-6">Shipping Address</h2>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">First Name</label>
                          <input
                            type="text"
                            name="firstName"
                            value={shippingData.firstName}
                            onChange={handleShippingChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">Last Name</label>
                          <input
                            type="text"
                            name="lastName"
                            value={shippingData.lastName}
                            onChange={handleShippingChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      </div>

                      <div className="mt-6">
                        <label className="block text-sm font-semibold text-foreground mb-2">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={shippingData.email}
                          onChange={handleShippingChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div className="mt-6">
                        <label className="block text-sm font-semibold text-foreground mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={shippingData.phone}
                          onChange={handleShippingChange}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div className="mt-6">
                        <label className="block text-sm font-semibold text-foreground mb-2">Address</label>
                        <input
                          type="text"
                          name="address"
                          value={shippingData.address}
                          onChange={handleShippingChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>

                      <div className="grid md:grid-cols-3 gap-6 mt-6">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">City</label>
                          <input
                            type="text"
                            name="city"
                            value={shippingData.city}
                            onChange={handleShippingChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">State/Province</label>
                          <input
                            type="text"
                            name="state"
                            value={shippingData.state}
                            onChange={handleShippingChange}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">Zip Code</label>
                          <input
                            type="text"
                            name="zipCode"
                            value={shippingData.zipCode}
                            onChange={handleShippingChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                      </div>

                      <div className="mt-6">
                        <label className="block text-sm font-semibold text-foreground mb-2">Country</label>
                        <select
                          name="country"
                          value={shippingData.country}
                          onChange={handleShippingChange}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="">Select country</option>
                          <option value="US">United States</option>
                          <option value="CA">Canada</option>
                          <option value="MX">Mexico</option>
                          <option value="GB">United Kingdom</option>
                          <option value="AU">Australia</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition flex items-center justify-center gap-2"
                    >
                      Continue to Payment
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </form>
                )}

                {currentStep === "payment" && (
                  <form onSubmit={handlePaymentSubmit} className="space-y-6">
                    <div className="bg-card rounded-lg border border-border p-8">
                      <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                        <Lock className="w-5 h-5" />
                        Payment Information
                      </h2>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">Cardholder Name</label>
                        <input
                          type="text"
                          name="cardName"
                          value={paymentData.cardName}
                          onChange={handlePaymentChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="John Doe"
                        />
                      </div>

                      <div className="mt-6">
                        <label className="block text-sm font-semibold text-foreground mb-2">Card Number</label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={paymentData.cardNumber}
                          onChange={handlePaymentChange}
                          required
                          maxLength={19}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                          placeholder="4532 1234 5678 9010"
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 mt-6">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">Expiry Date</label>
                          <input
                            type="text"
                            name="expiry"
                            value={paymentData.expiry}
                            onChange={handlePaymentChange}
                            required
                            maxLength={5}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                            placeholder="MM/YY"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">CVV</label>
                          <input
                            type="text"
                            name="cvv"
                            value={paymentData.cvv}
                            onChange={handlePaymentChange}
                            required
                            maxLength={4}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary font-mono"
                            placeholder="123"
                          />
                        </div>
                      </div>

                      <div className="mt-8 p-4 bg-accent/5 rounded-lg border border-accent/20">
                        <p className="text-sm text-muted-foreground">
                          Your payment information is encrypted and secure. We use industry-standard SSL encryption.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button
                        type="button"
                        onClick={() => setCurrentStep("shipping")}
                        className="flex-1 py-3 border border-border text-foreground font-semibold rounded-lg hover:bg-muted transition"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition"
                      >
                        Complete Order
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Order Summary Sidebar */}
              <div className="space-y-6">
                <div className="bg-card rounded-lg border border-border p-6 sticky top-20 space-y-6">
                  <h3 className="text-lg font-bold text-foreground">Order Summary</h3>

                  {/* Order Items */}
                  <div className="space-y-3 border-b border-border pb-6 max-h-64 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.name} x {item.quantity}
                        </span>
                        <span className="text-foreground font-semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax</span>
                      <span className="text-foreground">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className={shipping === 0 ? "text-accent font-semibold" : "text-foreground"}>
                        {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4 flex justify-between">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
