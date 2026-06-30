"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    title: "Fiber Art",
    description:
      "Original mixed-media works capturing culture, heritage, and stories. One-of-a-kind pieces for permanent collections.",
    gradient: "from-violet-700 via-purple-700 to-indigo-900",
    accentBg: "bg-violet-500/20",
    link: "https://blessedhands.store/fiber-art",
    emoji: "🎨",
    badge: "Original Works",
    stat: "Permanent Collections",
  },
  {
    title: "Custom Quilts",
    description:
      "Meticulously handmade quilts blending artistic expression with functional beauty. Heirlooms crafted to last generations.",
    gradient: "from-amber-600 via-orange-700 to-yellow-900",
    accentBg: "bg-amber-500/20",
    link: "https://blessedhands.store/quilts",
    emoji: "🪡",
    badge: "Handcrafted",
    stat: "Generational Quality",
  },
  {
    title: "Art Prints",
    description:
      "Gallery-quality prints of Blessed Hands originals. Bring culturally rich art into your space at an accessible price.",
    gradient: "from-teal-600 via-cyan-700 to-emerald-900",
    accentBg: "bg-teal-500/20",
    link: "https://blessedhands.store/prints",
    emoji: "🖼️",
    badge: "Gallery Quality",
    stat: "Available Now",
  },
  {
    title: "Branded Merch",
    description:
      "Custom quilts and merchandise branded with YOUR logo or imagery. Let Blessed Hands bring your brand to life in fiber.",
    gradient: "from-rose-600 via-fuchsia-700 to-pink-900",
    accentBg: "bg-rose-500/20",
    link: "https://blessedhands.store/shop",
    emoji: "✨",
    badge: "Custom Orders",
    stat: "Contact for Pricing",
  },
]

export function CollectionsSection() {
  return (
    <section className="bg-[#FAF2E8] py-24 md:py-32">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-[#D4A017] font-bold text-xs tracking-[0.25em] uppercase mb-4 bg-[#D4A017]/10 px-4 py-2 rounded-full"
          >
            Explore the Collection
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#1E0B40] leading-tight mb-5"
          >
            Art That Tells
            <br />
            <em className="not-italic text-[#7B3FA0]">Your Story</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg max-w-xl mx-auto"
          >
            From nationally exhibited originals to custom commissions — there's something here for every collector, every budget, every story.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {collections.map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Link href={col.link} className="block group h-full">
                <div
                  className={`relative bg-gradient-to-br ${col.gradient} rounded-3xl p-6 h-full min-h-[320px] flex flex-col justify-between overflow-hidden transition-all duration-400 group-hover:-translate-y-3 group-hover:shadow-2xl group-hover:shadow-black/30 cursor-pointer`}
                >
                  {/* Badge top */}
                  <div className="flex items-start justify-between mb-6">
                    <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/20">
                      {col.badge}
                    </span>
                    <span className="text-4xl">{col.emoji}</span>
                  </div>

                  {/* Content bottom */}
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2.5 leading-tight">
                      {col.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-5">
                      {col.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/50 text-xs font-medium">{col.stat}</span>
                      <span className="inline-flex items-center gap-1 text-sm font-bold text-white bg-white/15 group-hover:bg-white/25 px-3 py-1.5 rounded-full transition-colors">
                        Explore
                        <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>

                  {/* Decorative circles */}
                  <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/5" />
                  <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-white/3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="https://blessedhands.store/shop"
            className="inline-flex items-center gap-2 text-[#1E0B40] font-semibold hover:text-[#7B3FA0] transition-colors group text-base"
          >
            Browse All Available Works
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
