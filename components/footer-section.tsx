import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin } from "lucide-react"

const shopLinks = [
  { label: "Fiber Art", href: "https://blessedhands.store/fiber-art" },
  { label: "Quilts", href: "https://blessedhands.store/quilts" },
  { label: "Prints", href: "https://blessedhands.store/prints" },
  {
    label: "Available Works",
    href: "https://blessedhands.store/shop/ols/categories/available-for-sale",
  },
  { label: "Shop All", href: "https://blessedhands.store/shop" },
]

const companyLinks = [
  { label: "Upcoming Exhibits", href: "https://blessedhands.store/upcoming-exhibits" },
  {
    label: "Private Collections",
    href: "https://blessedhands.store/fiber-art#9aba35fe-b750-4eeb-b7aa-e15a10e291f1",
  },
  { label: "Commission a Piece", href: "https://blessedhands.store/contact" },
  { label: "Contact Janette", href: "https://blessedhands.store/contact" },
]

const legalLinks = [
  { label: "Privacy Policy", href: "https://blessedhands.store/privacy-policy" },
  { label: "Terms & Conditions", href: "https://blessedhands.store/terms-and-conditions" },
  { label: "Return Policy", href: "https://blessedhands.store/return-%26-refund-policy" },
]

export function FooterSection() {
  return (
    <footer className="bg-[#060010] text-white">
      {/* Gold top border */}
      <div className="h-[3px] bg-gradient-to-r from-[#1E0B40] via-[#D4A017] to-[#1E0B40]" />

      <div className="container mx-auto px-4 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="https://blessedhands.store" className="inline-block mb-5">
              <Image
                src="https://img1.wsimg.com/isteam/ip/77cb8410-4ad7-4476-a381-ee99c12b5b22/Blessed%20Hands%20Logo%20Official-2e87e2f.png"
                alt="Blessed Hands, LLC"
                width={150}
                height={54}
                unoptimized
                className="h-11 w-auto brightness-0 invert opacity-90"
              />
            </Link>

            <p className="text-white/50 text-sm leading-relaxed mb-7 max-w-xs">
              Original fiber art, custom quilts, and culturally inspired designs by
              Janette Holland. Handcrafted with love, built to last generations.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mb-6">
              <a
                href="https://www.facebook.com/755829151262108"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/8 hover:bg-[#D4A017] flex items-center justify-center transition-colors duration-200 group"
              >
                <svg
                  className="w-4 h-4 text-white/60 group-hover:text-[#1E0B40]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/her.blessedhands"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/8 hover:bg-[#D4A017] flex items-center justify-center transition-colors duration-200 group"
              >
                <svg
                  className="w-4 h-4 text-white/60 group-hover:text-[#1E0B40]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>

            {/* Instagram handle callout */}
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
              <div className="w-1.5 h-1.5 bg-[#D4A017] rounded-full animate-pulse" />
              <span className="text-white/50 text-xs font-medium">@her.blessedhands</span>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-[#D4A017] font-bold text-xs tracking-[0.2em] uppercase mb-5">
              Shop
            </h4>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-[#D4A017] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[#D4A017] font-bold text-xs tracking-[0.2em] uppercase mb-5">
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-[#D4A017] transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#D4A017] font-bold text-xs tracking-[0.2em] uppercase mb-5">
              Contact
            </h4>
            <div className="space-y-4">
              <a
                href="tel:7039190029"
                className="flex items-start gap-3 text-white/50 hover:text-[#D4A017] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#D4A017] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-white/70">Call Janette</p>
                  <p className="text-sm">703-919-0029</p>
                </div>
              </a>
              <Link
                href="https://blessedhands.store/contact"
                className="flex items-start gap-3 text-white/50 hover:text-[#D4A017] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#D4A017] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-white/70">Send a Message</p>
                  <p className="text-sm">Online contact form</p>
                </div>
              </Link>
              <div className="flex items-start gap-3 text-white/50">
                <MapPin className="h-4 w-4 text-[#D4A017] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-white/70">Based In</p>
                  <p className="text-sm">Virginia, USA</p>
                </div>
              </div>
            </div>

            {/* Commission CTA mini */}
            <div className="mt-7 bg-[#D4A017]/10 border border-[#D4A017]/20 rounded-2xl p-4">
              <p className="text-white/70 text-xs font-semibold mb-1">
                🎨 Custom Commissions Open
              </p>
              <p className="text-white/45 text-xs mb-3">
                Work with Janette to create your one-of-a-kind piece.
              </p>
              <Link
                href="https://blessedhands.store/contact"
                className="inline-flex items-center gap-1.5 bg-[#D4A017] hover:bg-[#F0C84E] text-[#1E0B40] text-xs font-bold px-4 py-2 rounded-full transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm text-center md:text-left">
            © 2026 Blessed Hands, LLC — All Rights Reserved.
            <span className="ml-1">Unauthorized use of any images will result in legal action.</span>
          </p>
          <div className="flex flex-wrap items-center gap-4 justify-center">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-white/30 hover:text-white/60 transition-colors text-xs"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
