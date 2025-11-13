"use client"

import { useState } from "react"
import { Menu, X, ShoppingCart, Search } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold">
              A
            </div>
            <span className="text-lg md:text-xl font-bold text-foreground hidden sm:block">AUTOPARTS</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-8">
            <a href="#" className="text-sm font-medium hover:text-primary transition">
              Home
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition">
              Shop
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition">
              Categories
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition">
              About
            </a>
            <a href="#" className="text-sm font-medium hover:text-primary transition">
              Contact
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-lg transition hidden md:block">
              <Search size={20} className="text-foreground" />
            </button>
            <button className="relative p-2 hover:bg-muted rounded-lg transition">
              <ShoppingCart size={20} className="text-foreground" />
              <span className="absolute top-0 right-0 w-5 h-5 bg-accent text-accent-foreground text-xs rounded-full flex items-center justify-center font-bold">
                0
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-muted rounded-lg transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            <a href="#" className="px-4 py-2 text-sm font-medium hover:bg-muted rounded transition">
              Home
            </a>
            <a href="#" className="px-4 py-2 text-sm font-medium hover:bg-muted rounded transition">
              Shop
            </a>
            <a href="#" className="px-4 py-2 text-sm font-medium hover:bg-muted rounded transition">
              Categories
            </a>
            <a href="#" className="px-4 py-2 text-sm font-medium hover:bg-muted rounded transition">
              About
            </a>
            <a href="#" className="px-4 py-2 text-sm font-medium hover:bg-muted rounded transition">
              Contact
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
