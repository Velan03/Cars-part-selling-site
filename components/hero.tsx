"use client"

import { PlayCircle } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative w-full h-screen max-h-screen min-h-96 md:min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url(/placeholder.svg?height=1080&width=1920&query=premium%20black%20sports%20car%20racing)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left w-full">
        <div className="max-w-2xl">
          <div className="text-primary mb-4 text-sm md:text-base font-semibold uppercase tracking-widest">
            Premium Goods
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight">
            For <br className="hidden md:block" />
            <span className="text-primary">Racers</span>
          </h1>
          <p className="text-gray-300 text-lg mb-8 max-w-xl leading-relaxed">
            Unleash your vehicle's true potential with our premium collection of automotive parts and accessories.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded font-semibold transition">
              Shop Now
            </button>
            <button className="border-2 border-primary text-primary hover:bg-primary/10 px-8 py-3 rounded font-semibold transition flex items-center gap-2 justify-center">
              <PlayCircle size={20} />
              Watch Demo
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-gray-400">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
