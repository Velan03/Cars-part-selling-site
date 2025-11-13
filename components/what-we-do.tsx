"use client"

export default function WhatWeDo() {
  const team = [
    {
      name: "John Anderson",
      title: "Founder & Lead Mechanic",
      description: "Expert with 20+ years in automotive aftermarket",
      image: "/professional-mechanic-man-portrait.jpg",
    },
    {
      name: "Sarah Chen",
      title: "Sales Manager",
      description: "Dedicated to finding the perfect parts for your build",
      image: "/professional-woman-sales-portrait.jpg",
    },
    {
      name: "Mike Rodriguez",
      title: "Technical Specialist",
      description: "Helping customers with installation and setup",
      image: "/professional-technician-man-portrait.jpg",
    },
  ]

  return (
    <section className="bg-background py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What We <span className="text-primary">Do</span>
          </h2>
          <p className="text-muted-foreground text-lg">Meet our dedicated team</p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-card rounded-lg overflow-hidden hover:shadow-lg hover:shadow-primary/20 transition group"
            >
              {/* Image */}
              <div className="relative h-48 md:h-64 overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-primary font-semibold text-sm mb-3">{member.title}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.description}</p>
              </div>

              {/* Hover Action */}
              <div className="px-6 pb-6">
                <button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-2 rounded font-semibold transition">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
