"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Phone, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://img1.wsimg.com/isteam/ip/77cb8410-4ad7-4476-a381-ee99c12b5b22/Regal%20Perspective%20JPG%20-%20Print.jpg"
          alt="Regal Perspective — Original Fiber Art by Janette Holland"
          fill
          className="object-cover object-center scale-105"
          priority
          unoptimized
        />
        {/* Layered gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E0B40]/92 via-[#1E0B40]/75 to-[#2D1060]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0118]/60 via-transparent to-transparent" />
      </div>

      {/* Decorative floating shapes */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-[#D4A017]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/3 w-96 h-96 rounded-full bg-[#7B3FA0]/10 blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 bg-[#D4A017]/15 border border-[#D4A017]/35 text-[#F0C84E] px-5 py-2 rounded-full text-sm font-semibold backdrop-blur-sm">
              <span className="w-2 h-2 bg-[#D4A017] rounded-full animate-pulse" />
              Nationally Exhibited Artist · Est. 2017 in Virginia
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.08] mb-6"
          >
            Where Culture
            <br />
            <span className="shimmer-text">Speaks Through</span>
            <br />
            Thread
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="text-white/75 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl"
          >
            Original fiber art, custom quilts, and spiritually inspired designs by{" "}
            <strong className="text-white font-semibold">Janette Holland</strong>.
            Each piece carries a soul — handcrafted to last generations.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Link href="https://blessedhands.store/shop">
              <Button
                size="lg"
                className="bg-[#D4A017] hover:bg-[#F0C84E] text-[#1E0B40] font-bold px-8 py-6 text-base rounded-full group shadow-lg shadow-amber-600/30 transition-all duration-200"
              >
                Shop the Collection
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="https://blessedhands.store/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/50 text-white hover:bg-white/10 hover:border-white/80 px-8 py-6 text-base rounded-full backdrop-blur-sm transition-all duration-200"
              >
                Commission a Piece
              </Button>
            </Link>
          </motion.div>

          {/* Social proof strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-wrap items-center gap-5"
          >
            {[
              { icon: "⭐", text: "100+ Commissions" },
              { icon: "🏛️", text: "National Exhibitions" },
              { icon: "🪡", text: "Handcrafted" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 text-white/65 text-sm"
              >
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
            <a
              href="tel:7039190029"
              className="flex items-center gap-1.5 text-[#D4A017] hover:text-[#F0C84E] transition-colors text-sm font-medium ml-2"
            >
              <Phone className="h-3.5 w-3.5" />
              703-919-0029
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-white/25 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1.5 h-1.5 bg-[#D4A017] rounded-full" />
        </motion.div>
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
      </motion.div>
    </section>
  )
}
