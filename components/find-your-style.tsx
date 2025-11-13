"use client"

import { Play } from "lucide-react"

export default function FindYourStyle() {
  return (
    <section className="relative w-full h-96 md:h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url(/placeholder.svg?height=1080&width=1920&query=luxury%20sports%20car%20street%20racing)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left w-full h-full flex items-center">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 text-white">
            Find Your Own <br className="hidden md:block" />
            <span className="text-primary">Style</span>
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-lg leading-relaxed">
            Whether you're building a street racer or a track machine, we have everything you need to customize and
            upgrade your vehicle.
          </p>

          <button className="flex items-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded font-semibold transition group">
            <Play size={20} className="group-hover:translate-x-1 transition" />
            Watch Full Story
          </button>
        </div>
      </div>
    </section>
  )
}
