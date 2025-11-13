"use client"

import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

export default function Testimonials() {
  const testimonials = [
    {
      name: "David Mitchell",
      role: "Racing Enthusiast",
      text: "The quality of parts from AutoParts is unmatched. My car has never performed better!",
      image: "/man-customer-portrait.jpg",
      rating: 5,
    },
    {
      name: "Emma Wilson",
      role: "Car Collector",
      text: "Exceptional service and incredible selection. Highly recommend to any car enthusiast!",
      image: "/woman-customer-portrait.jpg",
      rating: 5,
    },
  ]

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/placeholder.svg?height=1080&width=1920&query=red%20sports%20car%20racing)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/40" />

      {/* Content */}
      <div className="relative z-10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-2 text-white">Why Us?</h2>
            <p className="text-2xl md:text-3xl font-bold text-primary">Testimonials</p>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-lg p-6 md:p-8 hover:bg-white/20 transition"
              >
                <Quote size={32} className="text-primary mb-4" />
                <p className="text-white text-lg leading-relaxed mb-6">&quot;{testimonial.text}&quot;</p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-primary text-sm">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mt-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-12">
            <button className="w-12 h-12 rounded-full bg-primary/20 hover:bg-primary/40 text-primary flex items-center justify-center transition">
              <ChevronLeft size={24} />
            </button>
            <button className="w-12 h-12 rounded-full bg-primary/20 hover:bg-primary/40 text-primary flex items-center justify-center transition">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
