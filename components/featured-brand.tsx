"use client"

import { ShoppingCart, Star } from "lucide-react"

export default function FeaturedBrand() {
  const products = [
    {
      name: "Sport Wheel Classic",
      price: '11,599',
      originalPrice: '18,599',
      rating: 4.8,
      image: "/premium-car-wheel-alloy.jpg",
    },
    {
      name: "Performance Wheel Pro",
      price: '12,099',
      originalPrice: '15,599',
      rating: 4.9,
      image: "/black-racing-wheel-rim.jpg",
    },
    {
      name: "Elite Wheel Series",
      price: '14,099',
      originalPrice: '17,099',
      rating: 4.7,
      image: "/silver-alloy-wheel-rim.jpg",
    },
    {
      name: "Track Wheel Master",
      price: '12,049',
      originalPrice: '14,099',
      rating: 4.9,
      image: "/chrome-wheel-racing.jpg",
    },
    {
      name: "Custom Wheel Gold",
      price: '14,049',
      originalPrice: '16,099',
      rating: 4.8,
      image: "/gold-wheel-luxury.jpg",
    },
    {
      name: "Street Wheel Plus",
      price: 1299,
      originalPrice: 1599,
      rating: 4.6,
      image: "/street-racing-wheel.jpg",
    },
  ]

  return (
    <section className="bg-card py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="text-primary">Brand</span>
          </h2>
          <p className="text-muted-foreground text-lg">Browse our premium collection</p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-background rounded-lg overflow-hidden hover:shadow-lg hover:shadow-primary/20 transition group"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold mb-2">{product.name}</h3>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-600"}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">{product.rating}</span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-bold text-primary">₹{product.price}</span>
                  <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice}</span>
                </div>

                {/* Button */}
                <button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-2 rounded font-semibold transition flex items-center justify-center gap-2">
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-12">
          <button className="w-10 h-10 rounded bg-primary text-primary-foreground font-semibold hover:opacity-90 transition">
            1
          </button>
          <button className="w-10 h-10 rounded bg-muted text-foreground font-semibold hover:bg-border transition">
            2
          </button>
          <button className="w-10 h-10 rounded bg-muted text-foreground font-semibold hover:bg-border transition">
            3
          </button>
        </div>
      </div>
    </section>
  )
}
