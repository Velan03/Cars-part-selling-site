"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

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
      rating: 4.5,
    },
    {
      name: "Liam Carter",
      role: "Garage Owner",
      text: "Excellent quality and fast shipping — AutoParts has become my go-to supplier.",
      image: "/man-customer-portrait.jpg",
      rating: 4.9,
    },
    {
      name: "Sophia Lopez",
      role: "Auto Designer",
      text: "Beautifully crafted parts, great durability, and stellar service!",
      image: "/woman-customer-portrait.jpg",
      rating: 5,
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => handleNext(), 6000);
    return () => clearInterval(interval);
  }, [current]);

  const handlePrev = () =>
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  const handleNext = () =>
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/review.webp)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/40" />

      {/* Content */}
      <div className="relative z-10 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Header */}
          <div className="mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-2 text-white">
              Why Us?
            </h2>
            <p className="text-2xl md:text-3xl font-bold text-primary">
              Testimonials
            </p>
          </div>

          {/* Carousel Container */}
          <div className="relative flex items-center justify-center">
            <div className="overflow-hidden w-full max-w-3xl">
              <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{
                  transform: `translateX(-${current * 100}%)`,
                }}
              >
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-full px-2 sm:px-4"
                  >
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 md:p-10 mx-auto shadow-lg hover:bg-white/20 transition flex flex-col items-center text-center">
                      <Quote size={36} className="text-primary mb-4" />
                      <p className="text-white text-base sm:text-lg md:text-xl leading-relaxed mb-6 max-w-xl mx-auto">
                        “{testimonial.text}”
                      </p>

                      <img
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover mb-3 border-2 border-primary/50"
                      />

                      <p className="font-semibold text-white text-lg">
                        {testimonial.name}
                      </p>
                      <p className="text-primary text-sm mb-3">
                        {testimonial.role}
                      </p>

                      <div className="flex gap-1 justify-center">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className={`text-lg ${
                              i + 1 <= Math.floor(testimonial.rating)
                                ? "text-yellow-400"
                                : i < testimonial.rating
                                ? "text-yellow-300"
                                : "text-gray-500"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 bg-primary/30 hover:bg-primary/50 text-white rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center transition"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 bg-primary/30 hover:bg-primary/50 text-white rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center transition"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 gap-3">
            {testimonials.map((_, index) => (
              <button
                title="v1"
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full transition ${
                  index === current ? "bg-primary" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
