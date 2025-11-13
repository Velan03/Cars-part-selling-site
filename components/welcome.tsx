"use client"

import { Plus } from "lucide-react"

export default function Welcome() {
  const categories = [
    {
      name: "Body Parts",
      image: "/chevrolet-corvette.avif",
      // color: "from-gray-700 to-gray-900",
    },
    {
      name: "Interior",
      image: "/car-Interior.webp",
      // color: "from-yellow-600 to-yellow-900",
    },
    {
      name: "Electrical",
      image: "/car-Electrical.jpg",
      // color: "from-red-600 to-red-900",
    },
    {
      name: "Doors",
      image: "/car-door.jpg",
      // color: "from-blue-600 to-blue-900",
    },
    {
      name: "Suspension",
      image: "/car-suspension.webp",
      // color: "from-purple-600 to-purple-900",
    },
    {
      name: "Other",
      image: "/others.jpg",
      // color: "from-gray-600 to-gray-800",
    },
  ]

  return (
    <section className="bg-card py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to <span className="text-primary">AutoParts</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our premium automotive parts collection
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="relative h-48 rounded-lg overflow-hidden group cursor-pointer"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                style={{
                  backgroundImage: `url(${category.image})`,
                }}
              />

              {/* Gradient Overlay */}
              {/* <div
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-70`}
              /> */}

              {/* Dark Hover Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />

              {/* Text */}
              <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
                <h3 className="text-white text-xl font-semibold drop-shadow-md">
                  {category.name}
                </h3>
              </div>

              {/* Plus Icon */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-primary rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <Plus size={20} className="text-primary-foreground" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
