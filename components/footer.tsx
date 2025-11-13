"use client"

import { Mail, MapPin, Phone, Facebook, Instagram, Twitter, Linkedin } from "lucide-react"

export default function Footer() {
  const handleScroll = (id: string) => {
    const section = document.getElementById(id)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <footer className="bg-card border-t border-border" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div
              className="flex items-center gap-2 mb-4 cursor-pointer"
              onClick={() => handleScroll("hero")}
            >
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold">
                A
              </div>
              <span className="font-bold text-lg">AUTOPARTS</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Your trusted source for premium automotive parts and accessories.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => handleScroll("hero")}
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll("featured")}
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Shop
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll("welcome")}
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Categories
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScroll("about")}
                  className="text-muted-foreground hover:text-primary transition"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition">
                  Returns
                </a>
              </li>
              <li>
                <button
                  onClick={() => handleScroll("contact")}
                  className="text-muted-foreground hover:text-primary transition"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <Phone size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Mail size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <a href="mailto:info@autoparts.com" className="text-muted-foreground hover:text-primary transition">
                  info@autoparts.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <p className="text-muted-foreground">
                  123 Auto Lane, Motor City, MC 12345
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">© 2025 AutoParts. All rights reserved.</p>

          {/* Social Links */}
          <div className="flex gap-4 mt-4 md:mt-0">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition"
            >
              <Facebook size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition"
            >
              <Instagram size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition"
            >
              <Twitter size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
