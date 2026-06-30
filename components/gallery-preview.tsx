"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const artworks = [
  {
    title: "Regal Perspective",
    medium: "Original Fiber Art",
    imageUrl:
      "https://img1.wsimg.com/isteam/ip/77cb8410-4ad7-4476-a381-ee99c12b5b22/Regal%20Perspective%20JPG%20-%20Print.jpg",
    gradient: null,
    featured: true,
  },
  {
    title: "Distinguished Gentlemen",
    medium: "Original Fiber Art",
    imageUrl: null,
    gradient: "from-violet-600 via-purple-700 to-indigo-900",
    pattern: "diamonds",
    featured: false,
  },
  {
    title: "Cultural Heritage",
    medium: "Mixed Media Series",
    imageUrl: null,
    gradient: "from-teal-500 via-cyan-600 to-emerald-800",
    pattern: "chevrons",
    featured: false,
  },
  {
    title: "Give Her Roses",
    medium: "Fiber Art Print",
    imageUrl: null,
    gradient: "from-fuchsia-600 via-rose-500 to-pink-800",
    pattern: "stars",
    featured: false,
  },
  {
    title: "Family Legacy",
    medium: "Custom Quilt",
    imageUrl: null,
    gradient: "from-amber-600 via-orange-600 to-red-800",
    pattern: "grid",
    featured: false,
  },
]

function ArtworkPlaceholder({ artwork }: { artwork: (typeof artworks)[0] }) {
  return (
    <div
      className={`absolute inset-0 bg-gradient-to-br ${artwork.gradient}`}
    >
      {/* Quilting pattern overlays */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 28px), repeating-linear-gradient(90deg, rgba(255,255,255,0.4) 0px, rgba(255,255,255,0.4) 1px, transparent 1px, transparent 28px)",
        }}
      />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(255,255,255,0.3) 0px, rgba(255,255,255,0.3) 1px, transparent 1px, transparent 20px)",
        }}
      />
      {/* Center monogram */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-white/20 text-8xl font-black select-none">
          {artwork.title.charAt(0)}
        </span>
      </div>
    </div>
  )
}

export function GalleryPreview() {
  return (
    <section className="bg-[#0A0118] py-24 md:py-32">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block text-[#D4A017] font-bold text-xs tracking-[0.25em] uppercase mb-3"
            >
              The Gallery
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-5xl font-bold text-white leading-tight"
            >
              Art That Moves
              <br />
              <span className="shimmer-text">the Nation</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link href="https://blessedhands.store/fiber-art">
              <Button
                variant="outline"
                className="border-[#D4A017]/40 text-[#D4A017] hover:bg-[#D4A017] hover:text-[#1E0B40] rounded-full gap-2 transition-all duration-200"
              >
                View All Works
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {/* Featured large piece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-2 row-span-2"
          >
            <Link href="https://blessedhands.store/shop/ols/categories/available-for-sale">
              <div className="relative rounded-3xl overflow-hidden aspect-square group cursor-pointer">
                <Image
                  src={artworks[0].imageUrl!}
                  alt={artworks[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  unoptimized
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="font-display text-white text-2xl font-bold">
                    {artworks[0].title}
                  </p>
                  <p className="text-white/70 text-sm mb-3">{artworks[0].medium}</p>
                  <span className="inline-flex items-center gap-1.5 bg-[#D4A017] text-[#1E0B40] text-xs font-bold px-3 py-1.5 rounded-full">
                    <ExternalLink className="h-3 w-3" />
                    View in Shop
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Smaller artwork squares */}
          {artworks.slice(1).map((artwork, i) => (
            <motion.div
              key={artwork.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i + 1) * 0.1, duration: 0.6 }}
            >
              <Link href="https://blessedhands.store/fiber-art">
                <div className="relative rounded-2xl overflow-hidden aspect-square group cursor-pointer">
                  <ArtworkPlaceholder artwork={artwork} />
                  {/* Hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                  <div className="absolute inset-0 flex items-end p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <div>
                      <p className="font-display text-white text-sm font-bold leading-tight">
                        {artwork.title}
                      </p>
                      <p className="text-white/65 text-xs">{artwork.medium}</p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Exhibits callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/5 border border-white/10 rounded-2xl p-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#D4A017]/15 flex items-center justify-center text-2xl flex-shrink-0">
              🏛️
            </div>
            <div>
              <p className="text-white font-semibold">Nationally Traveling Exhibits</p>
              <p className="text-white/50 text-sm">
                Blessed Hands artwork is currently on display across the country
              </p>
            </div>
          </div>
          <Link href="https://blessedhands.store/upcoming-exhibits">
            <Button
              size="sm"
              className="bg-[#D4A017] hover:bg-[#F0C84E] text-[#1E0B40] font-bold rounded-full whitespace-nowrap"
            >
              View Upcoming Exhibits
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
