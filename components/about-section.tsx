"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, MapPin, Award, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

const stats = [
  { value: "2017", label: "Founded", emoji: "🌱" },
  { value: "100+", label: "Custom Commissions", emoji: "🪡" },
  { value: "National", label: "Exhibition Reach", emoji: "🏛️" },
  { value: "∞", label: "Generational Legacy", emoji: "✨" },
]

const highlights = [
  "Self-taught quilter and mixed-media artist",
  "Inspired by rural Natchitoches, Louisiana roots",
  "Permanent collections across the country",
  "Nationally traveling art exhibitions",
  "Custom commissions accepted year-round",
]

export function AboutSection() {
  return (
    <section className="bg-white py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-[#1E0B40] via-[#4A1A7A] to-[#7B3FA0] shadow-2xl">
              <Image
                src="https://img1.wsimg.com/isteam/ip/77cb8410-4ad7-4476-a381-ee99c12b5b22/Regal%20Perspective%20JPG%20-%20Print.jpg"
                alt="Regal Perspective — Blessed Hands Original Fiber Art"
                fill
                className="object-cover opacity-85 hover:opacity-100 transition-opacity duration-500"
                unoptimized
              />
              {/* Caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 pt-12">
                <p className="font-display text-white text-xl font-bold italic leading-snug">
                  &ldquo;Regal Perspective&rdquo;
                </p>
                <p className="text-white/60 text-sm mt-1">
                  Original Fiber Art · Blessed Hands, LLC
                </p>
              </div>
            </div>

            {/* Floating gold card */}
            <div className="absolute -right-5 top-10 bg-[#D4A017] text-[#1E0B40] rounded-2xl p-5 shadow-2xl float-anim hidden lg:block">
              <p className="font-display text-4xl font-black leading-none">7+</p>
              <p className="text-xs font-bold uppercase tracking-wide mt-1">Years of</p>
              <p className="text-xs font-bold uppercase tracking-wide">Excellence</p>
            </div>

            {/* Decorative purple block */}
            <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-2xl bg-[#1E0B40]/8 -z-10 hidden lg:block" />
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-2xl bg-[#D4A017]/8 -z-10 hidden lg:block" />
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#D4A017] font-bold text-xs tracking-[0.25em] uppercase mb-4 bg-[#D4A017]/10 px-4 py-2 rounded-full">
              Meet the Artist
            </span>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1E0B40] mb-6 leading-tight">
              Living Her Dream,
              <br />
              <span className="text-[#7B3FA0]">Sharing Her Gift</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-5">
              <strong className="text-[#1E0B40]">Janette Holland</strong> established Blessed Hands, LLC
              in March 2017 and grew it into a nationally recognized name in mixed media fiber arts.
              Her work has been commissioned for permanent collections and travels the nation as part
              of various exhibits.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Inspired by her upbringing in rural{" "}
              <strong className="text-[#1E0B40]">Natchitoches, Louisiana</strong>, her family,
              and her rich cultural heritage — Janette creates art that is spiritually meaningful,
              meticulously crafted, and built to endure. A self-taught quilter, chef, event planner,
              and interior decorator, she brings boundless creativity to every single piece.
            </p>

            {/* Location */}
            <div className="flex items-center gap-2 text-[#7B3FA0] font-semibold mb-8 text-sm">
              <MapPin className="h-4 w-4" />
              Virginia-based · Nationally Exhibited
            </div>

            {/* Highlights */}
            <div className="space-y-2 mb-10">
              {highlights.map((h) => (
                <div key={h} className="flex items-center gap-3 text-gray-600 text-sm">
                  <div className="w-4 h-4 rounded-full bg-[#D4A017]/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#D4A017]" />
                  </div>
                  {h}
                </div>
              ))}
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-4 gap-3 mb-10">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#FAF2E8] rounded-2xl p-3 text-center border border-[#D4A017]/15"
                >
                  <div className="text-xl mb-1">{stat.emoji}</div>
                  <div className="font-display text-xl font-bold text-[#1E0B40] leading-none">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400 mt-1 leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="https://blessedhands.store/fiber-art">
                <Button className="bg-[#1E0B40] hover:bg-[#4A1A7A] text-white px-8 py-6 rounded-full text-base font-semibold group transition-all duration-200">
                  View Full Collection
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="https://blessedhands.store/contact">
                <Button
                  variant="outline"
                  className="border-2 border-[#D4A017]/50 text-[#D4A017] hover:bg-[#D4A017] hover:text-[#1E0B40] px-8 py-6 rounded-full text-base font-semibold transition-all duration-200"
                >
                  <Heart className="mr-2 h-4 w-4" />
                  Commission a Piece
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
