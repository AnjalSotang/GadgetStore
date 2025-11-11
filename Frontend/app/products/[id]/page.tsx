// "use client"

// import { useState } from "react"
// import Navigation from "@/components/navigation"
// import Footer from "@/components/footer"
// import { Star, Heart, Share2, ShoppingCart, Truck, RefreshCw, Shield } from "lucide-react"
// import Link from "next/link"
// import { useCart } from "@/hooks/use-cart"

// const ALL_PRODUCTS = [
//   {
//     id: 1,
//     name: "Pro Max Ultra",
//     category: "Phones",
//     price: 999,
//     rating: 4.8,
//     reviews: 128,
//     image: "/placeholder.svg?key=yatce",
//     inStock: true,
//     brand: "Premium",
//     description: "Experience ultimate performance with cutting-edge technology and stunning display quality.",
//     specs: {
//       display: '6.7" Dynamic AMOLED',
//       processor: "Latest Gen Ultra",
//       ram: "12GB LPDDR5",
//       storage: "256GB UFS 4.0",
//       camera: "200MP Main + 50MP Ultra Wide",
//       battery: "5000mAh with 65W Fast Charging",
//       os: "Latest OS",
//     },
//     reviews: [
//       { author: "John D.", rating: 5, text: "Excellent phone! Best purchase ever.", date: "2 days ago" },
//       { author: "Sarah M.", rating: 4, text: "Great performance but a bit pricey.", date: "1 week ago" },
//     ],
//   },
//   {
//     id: 2,
//     name: "Galaxy Edge",
//     category: "Phones",
//     price: 799,
//     rating: 4.6,
//     reviews: 95,
//     image: "/placeholder.svg?key=4cx3y",
//     inStock: true,
//     brand: "Premium",
//     description: "Premium flagship with edge-to-edge display and advanced camera system.",
//     specs: {
//       display: '6.5" Curved AMOLED',
//       processor: "Premium Processor",
//       ram: "8GB LPDDR5",
//       storage: "128GB UFS 3.0",
//       camera: "108MP Main + 12MP Ultra Wide",
//       battery: "4500mAh with 25W Fast Charging",
//       os: "Latest OS",
//     },
//     reviews: [],
//   },
//   {
//     id: 3,
//     name: "Pixel Pro",
//     category: "Phones",
//     price: 699,
//     rating: 4.7,
//     reviews: 112,
//     image: "/placeholder.svg?key=sr1em",
//     inStock: true,
//     brand: "Standard",
//     description: "Powerful smartphone with exceptional camera and AI features.",
//     specs: {
//       display: '6.3" OLED',
//       processor: "Standard Processor",
//       ram: "8GB LPDDR5",
//       storage: "128GB UFS 3.0",
//       camera: "50MP Main + 12MP Ultra Wide",
//       battery: "4700mAh with 30W Fast Charging",
//       os: "Latest OS",
//     },
//     reviews: [],
//   },
//   {
//     id: 4,
//     name: "Compact Plus",
//     category: "Phones",
//     price: 499,
//     rating: 4.5,
//     reviews: 78,
//     image: "/placeholder.svg?key=824jr",
//     inStock: true,
//     brand: "Budget",
//     description: "Reliable and affordable smartphone with solid performance.",
//     specs: {
//       display: '6.0" IPS LCD',
//       processor: "Budget Processor",
//       ram: "4GB LPDDR4",
//       storage: "64GB UFS 2.0",
//       camera: "48MP Main + 8MP Ultra Wide",
//       battery: "4000mAh with 18W Fast Charging",
//       os: "Latest OS",
//     },
//     reviews: [],
//   },
//   {
//     id: 5,
//     name: "Wireless Buds Pro",
//     category: "Accessories",
//     price: 199,
//     rating: 4.6,
//     reviews: 85,
//     image: "/placeholder.svg?key=a844p",
//     inStock: true,
//     brand: "Premium",
//     description: "Premium wireless earbuds with active noise cancellation.",
//     specs: {
//       batteryLife: "8 hours (48 with case)",
//       noiseCancellation: "Active Noise Cancellation",
//       connectivity: "Bluetooth 5.3",
//       charging: "Wireless Charging",
//       water: "IPX4 Water Resistant",
//     },
//     reviews: [],
//   },
//   {
//     id: 6,
//     name: "Ultra Fast Charger",
//     category: "Accessories",
//     price: 49,
//     rating: 4.9,
//     reviews: 312,
//     image: "/placeholder.svg?key=b844q",
//     inStock: true,
//     brand: "Standard",
//     description: "Fast and reliable charger for all devices.",
//     specs: {
//       wattage: "65W",
//       compatibility: "Universal USB-C",
//       safety: "Multi-Protection",
//     },
//     reviews: [],
//   },
//   {
//     id: 7,
//     name: "Premium Screen Protector",
//     category: "Accessories",
//     price: 29,
//     rating: 4.7,
//     reviews: 156,
//     image: "/placeholder.svg?key=c844r",
//     inStock: true,
//     brand: "Standard",
//     description: "Tempered glass screen protector with full coverage.",
//     specs: {
//       material: "Tempered Glass",
//       thickness: "0.3mm",
//       hardness: "9H",
//     },
//     reviews: [],
//   },
//   {
//     id: 8,
//     name: "Leather Case Set",
//     category: "Accessories",
//     price: 39,
//     rating: 4.4,
//     reviews: 89,
//     image: "/placeholder.svg?key=d844s",
//     inStock: true,
//     brand: "Budget",
//     description: "Premium leather cases for style and protection.",
//     specs: {
//       material: "Premium Leather",
//       protection: "Full Coverage",
//     },
//     reviews: [],
//   },
//   {
//     id: 9,
//     name: "Wireless Charger Pad",
//     category: "Accessories",
//     price: 59,
//     rating: 4.8,
//     reviews: 203,
//     image: "/placeholder.svg?key=e844t",
//     inStock: true,
//     brand: "Premium",
//     description: "Fast wireless charging pad for convenient charging.",
//     specs: {
//       power: "15W Fast Charging",
//       compatibility: "All Qi-enabled devices",
//       design: "Minimalist Design",
//     },
//     reviews: [],
//   },
//   {
//     id: 10,
//     name: "Screen Repair Kit",
//     category: "Accessories",
//     price: 79,
//     rating: 4.3,
//     reviews: 67,
//     image: "/placeholder.svg?key=f844u",
//     inStock: false,
//     brand: "Standard",
//     description: "Complete screen repair kit with all tools.",
//     specs: {
//       tools: "Professional Grade",
//       compatibility: "Most Phones",
//     },
//     reviews: [],
//   },
// ]

// export default function ProductDetailPage({ params }: { params: { id: string } }) {
//   const { addToCart } = useCart()
//   const [quantity, setQuantity] = useState(1)
//   const [isWishlisted, setIsWishlisted] = useState(false)
//   const [addedToCart, setAddedToCart] = useState(false)

//   const product = ALL_PRODUCTS.find((p) => p.id === Number.parseInt(params.id))

//   if (!product) {
//     return (
//       <main className="min-h-screen bg-background">
//         <Navigation />
//         <div className="py-20 text-center">
//           <p className="text-muted-foreground">Product not found</p>
//           <Link href="/products" className="text-primary hover:underline mt-2 inline-block">
//             Back to products
//           </Link>
//         </div>
//         <Footer />
//       </main>
//     )
//   }

//   const handleAddToCart = () => {
//     addToCart({
//       id: product.id,
//       name: product.name,
//       price: product.price,
//       quantity: quantity,
//       image: product.image,
//       category: product.category,
//     })
//     setAddedToCart(true)
//     setTimeout(() => setAddedToCart(false), 2000)
//   }

//   return (
//     <main className="min-h-screen bg-background">
//       <Navigation />

//       <section className="py-8 md:py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <Link href="/products" className="text-primary hover:underline mb-6 inline-block">
//             ← Back to Products
//           </Link>

//           <div className="grid lg:grid-cols-2 gap-12">
//             {/* Product Image */}
//             <div className="bg-muted rounded-xl overflow-hidden h-96 md:h-full md:min-h-96">
//               <img
//                 src={product.image || "/placeholder.svg"}
//                 alt={product.name}
//                 className="w-full h-full object-cover"
//               />
//             </div>

//             {/* Product Info */}
//             <div className="space-y-6">
//               <div>
//                 <p className="text-sm font-semibold text-primary uppercase mb-2">{product.category}</p>
//                 <h1 className="text-4xl font-bold text-foreground mb-4">{product.name}</h1>
//                 <p className="text-muted-foreground text-lg">{product.description}</p>
//               </div>

//               {/* Rating */}
//               <div className="flex items-center gap-4">
//                 <div className="flex items-center gap-1">
//                   {[...Array(5)].map((_, i) => (
//                     <Star
//                       key={i}
//                       className={`w-5 h-5 ${
//                         i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted-foreground"
//                       }`}
//                     />
//                   ))}
//                 </div>
//                 <span className="text-muted-foreground">{product.reviews} reviews</span>
//               </div>

//               {/* Price */}
//               <div className="border-t border-border pt-6">
//                 <p className="text-4xl font-bold text-primary">${product.price}</p>
//                 <p className="text-sm text-muted-foreground mt-2">
//                   {product.inStock ? (
//                     <span className="text-accent font-semibold">In Stock</span>
//                   ) : (
//                     <span className="text-destructive font-semibold">Out of Stock</span>
//                   )}
//                 </p>
//               </div>

//               {/* Quantity & Actions */}
//               <div className="space-y-4">
//                 <div className="flex items-center gap-4">
//                   <label className="text-foreground font-semibold">Quantity:</label>
//                   <div className="flex items-center border border-border rounded-lg">
//                     <button
//                       onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                       className="px-4 py-2 text-foreground hover:bg-muted"
//                     >
//                       −
//                     </button>
//                     <span className="px-6 py-2 font-semibold text-foreground border-l border-r border-border">
//                       {quantity}
//                     </span>
//                     <button
//                       onClick={() => setQuantity(quantity + 1)}
//                       className="px-4 py-2 text-foreground hover:bg-muted"
//                     >
//                       +
//                     </button>
//                   </div>
//                 </div>

//                 <div className="flex gap-4">
//                   <button
//                     onClick={handleAddToCart}
//                     disabled={!product.inStock}
//                     className={`flex-1 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition ${
//                       addedToCart
//                         ? "bg-accent text-accent-foreground"
//                         : "bg-primary text-primary-foreground hover:bg-primary/90"
//                     } disabled:opacity-50 disabled:cursor-not-allowed`}
//                   >
//                     <ShoppingCart className="w-5 h-5" />
//                     {addedToCart ? "Added to Cart" : "Add to Cart"}
//                   </button>
//                   <button
//                     onClick={() => setIsWishlisted(!isWishlisted)}
//                     className={`px-6 py-3 rounded-lg border transition ${
//                       isWishlisted
//                         ? "bg-destructive/10 border-destructive text-destructive"
//                         : "border-border text-foreground hover:bg-muted"
//                     }`}
//                   >
//                     <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
//                   </button>
//                 </div>

//                 <button className="w-full py-3 border border-border text-foreground rounded-lg hover:bg-muted transition flex items-center justify-center gap-2">
//                   <Share2 className="w-4 h-4" />
//                   Share
//                 </button>
//               </div>

//               {/* Benefits */}
//               <div className="space-y-3 border-t border-border pt-6">
//                 <div className="flex items-center gap-3">
//                   <Truck className="w-5 h-5 text-primary flex-shrink-0" />
//                   <span className="text-sm text-muted-foreground">Free shipping on orders over $50</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <RefreshCw className="w-5 h-5 text-accent flex-shrink-0" />
//                   <span className="text-sm text-muted-foreground">Easy returns within 30 days</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Shield className="w-5 h-5 text-primary flex-shrink-0" />
//                   <span className="text-sm text-muted-foreground">Secure checkout with SSL</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Specs & Reviews Section */}
//           <div className="grid lg:grid-cols-2 gap-8 mt-16">
//             {/* Specifications */}
//             <div className="bg-card rounded-lg border border-border p-8">
//               <h2 className="text-2xl font-bold text-foreground mb-6">Specifications</h2>
//               <div className="space-y-4">
//                 {Object.entries(product.specs).map(([key, value]) => (
//                   <div key={key} className="flex justify-between border-b border-border pb-3">
//                     <span className="text-muted-foreground capitalize">
//                       {key.replace(/([A-Z])/g, " $1").toLowerCase()}
//                     </span>
//                     <span className="font-semibold text-foreground">{value}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             {/* Customer Reviews */}
//             <div className="bg-card rounded-lg border border-border p-8">
//               <h2 className="text-2xl font-bold text-foreground mb-6">Customer Reviews</h2>
//               {product.reviews.length > 0 ? (
//                 <div className="space-y-6">
//                   {product.reviews.map((review, idx) => (
//                     <div key={idx} className="border-b border-border pb-4">
//                       <div className="flex items-center gap-2 mb-2">
//                         {[...Array(5)].map((_, i) => (
//                           <Star
//                             key={i}
//                             className={`w-4 h-4 ${
//                               i < review.rating ? "fill-accent text-accent" : "text-muted-foreground"
//                             }`}
//                           />
//                         ))}
//                       </div>
//                       <p className="font-semibold text-foreground">{review.author}</p>
//                       <p className="text-sm text-muted-foreground mb-2">{review.date}</p>
//                       <p className="text-foreground">{review.text}</p>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
//               )}
//             </div>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </main>
//   )
// }
