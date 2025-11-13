"use client"

export default function Brands() {
  const brands = [
    { name: "Brand 1", logo: "🏁" },
    { name: "Brand 2", logo: "⚡" },
    { name: "Brand 3", logo: "🔧" },
    { name: "Brand 4", logo: "🚗" },
    { name: "Brand 5", logo: "💨" },
    { name: "Brand 6", logo: "🏆" },
    { name: "Brand 7", logo: "⭐" },
    { name: "Brand 8", logo: "🎯" },
  ]

  return (
    <section className="bg-background py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center justify-items-center">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition cursor-pointer"
            >
              <div className="text-3xl md:text-4xl">{brand.logo}</div>
              <span className="text-xs text-center text-muted-foreground">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
