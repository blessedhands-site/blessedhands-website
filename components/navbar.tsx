"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ShoppingCart, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const navLinks = [
  { href: "https://blessedhands.store/fiber-art", label: "Fiber Art" },
  { href: "https://blessedhands.store/quilts", label: "Quilts" },
  { href: "https://blessedhands.store/prints", label: "Prints" },
  { href: "https://blessedhands.store/upcoming-exhibits", label: "Exhibits" },
  { href: "https://blessedhands.store/contact", label: "Contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-[#1E0B40]/96 backdrop-blur-md shadow-xl shadow-black/30 py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="https://blessedhands.store" className="flex items-center gap-2 group">
          <Image
            src="https://img1.wsimg.com/isteam/ip/77cb8410-4ad7-4476-a381-ee99c12b5b22/Blessed%20Hands%20Logo%20Official-2e87e2f.png"
            alt="Blessed Hands, LLC"
            width={160}
            height={55}
            unoptimized
            className="h-10 w-auto brightness-0 invert"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-white/85 hover:text-[#D4A017] font-medium text-sm tracking-wide transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#D4A017] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:7039190029"
            className="flex items-center gap-1.5 text-white/60 hover:text-[#D4A017] text-sm transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            703-919-0029
          </a>
          <Link href="https://blessedhands.store/shop">
            <Button className="bg-[#D4A017] hover:bg-[#F0C84E] text-[#1E0B40] font-bold px-5 py-2 text-sm rounded-full transition-all duration-200 shadow-md shadow-amber-500/20">
              <ShoppingCart className="h-4 w-4 mr-1.5" />
              Shop Now
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2 hover:text-[#D4A017] transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#1E0B40]/98 border-t border-white/10 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-5 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center text-white/80 hover:text-[#D4A017] font-medium py-3 px-2 rounded-lg hover:bg-white/5 transition-all text-base"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 pb-1 space-y-2 border-t border-white/10 mt-3">
                <a
                  href="tel:7039190029"
                  className="flex items-center gap-2 text-white/60 hover:text-[#D4A017] py-2 px-2 text-sm transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  703-919-0029
                </a>
                <Link href="https://blessedhands.store/shop">
                  <Button className="w-full bg-[#D4A017] hover:bg-[#F0C84E] text-[#1E0B40] font-bold rounded-full py-5">
                    Shop the Collection
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
