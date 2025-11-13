"use client"

export default function Brands() {
  const brands = [
    { name: "Toyota", logo: "/brands/toyota.png" },
    { name: "Honda", logo: "/brands/honda.png" },
    { name: "Ford", logo: "/brands/ford.png" },
    { name: "BMW", logo: "/brands/bmw.png" },
    { name: "Mercedes-Benz", logo: "/brands/mercedes.png" },
    { name: "Audi", logo: "/brands/audi.png" },
    { name: "Nissan", logo: "/brands/nissan.png" },
    { name: "Hyundai", logo: "/brands/hyundai.png" },
  ]

  return (
    <section className="bg-background py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Our <span className="text-primary">Top Brands</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Trusted automotive manufacturers we partner with
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center justify-items-center">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-muted flex items-center justify-center overflow-hidden shadow-sm group-hover:shadow-md transition">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="object-contain w-12 h-12 md:w-16 md:h-16 opacity-70 group-hover:opacity-100 transition duration-300"
                />
              </div>
              <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
