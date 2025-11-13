"use client"

import Header from "@/components/header"
import Hero from "@/components/hero"
import Brands from "@/components/brands"
import Welcome from "@/components/welcome"
import WhatWeDo from "@/components/what-we-do"
import FindYourStyle from "@/components/find-your-style"
import FeaturedBrand from "@/components/featured-brand"
import Testimonials from "@/components/testimonials"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="w-full bg-background text-foreground">
      <Header />
      <Hero />
      <Brands />
      <Welcome />
      <WhatWeDo />
      <FindYourStyle />
      <FeaturedBrand />
      <Testimonials />
      <Footer />
    </main>
  )
}
