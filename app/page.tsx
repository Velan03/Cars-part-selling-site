"use client";

import Header from "@/components/header";
import Hero from "@/components/hero";
import Brands from "@/components/brands";
import Welcome from "@/components/welcome";
import WhatWeDo from "@/components/what-we-do";
import FindYourStyle from "@/components/find-your-style";
import FeaturedBrand from "@/components/featured-brand";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="w-full bg-background text-foreground">
      <Header />
      <section id="hero">
        <Hero />
      </section>
      <section id="brands">
        <Brands />
      </section>
      <section id="welcome">
        <Welcome />
      </section>
      <section id="about">
        <WhatWeDo />
      </section> 
      <FindYourStyle />
      <section id="featured">
        <FeaturedBrand />
      </section>
      <Testimonials />
      <section id="contact">
        <Footer />
      </section>
    </main>
  );
}
