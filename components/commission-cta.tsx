"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Phone, ArrowRight, Star, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"

const steps = [
  { num: "01", title: "Reach Out", desc: "Call or contact Janette to share your vision" },
  { num: "02", title: "Collaborate", desc: "Work together to design your unique piece" },
  { num: "03", title: "Receive Art", desc: "Receive your one-of-a-kind heirloom creation" },
]

export function CommissionCta() {
  return (
    <section className="relative bg-gradient-to-br from-[#0F0520] via-[#1E0B40] to-[#0F0520] py-24 md:py-32 overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#D4A017]/6 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#7B3FA0]/15 blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#D4A017]/3 blur-[120px] pointer-events-none" />

      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #D4A017 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative container mx-auto px-4">
        {/* Main content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 text-[#D4A017] font-bold text-xs tracking-[0.25em] uppercase mb-5 bg-[#D4A017]/10 border border-[#D4A017]/25 px-5 py-2.5 rounded-full">
              <Zap className="h-3.5 w-3.5" />
              Custom Commissions Open
            </span>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Create Something
              <br />
              <span className="shimmer-text">Uniquely Yours</span>
            </h2>

            <p className="text-white/65 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
              Work directly with Janette to commission a one-of-a-kind fiber art piece, custom quilt,
              or branded merchandise that tells YOUR story. Spiritual. Cultural. Unforgettable.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Link href="https://blessedhands.store/contact">
                <Button
                  size="lg"
                  className="bg-[#D4A017] hover:bg-[#F0C84E] text-[#1E0B40] font-bold px-10 py-7 text-base rounded-full group shadow-xl shadow-amber-500/25 transition-all duration-200"
                >
                  Start Your Commission
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="tel:7039190029">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/60 px-10 py-7 text-base rounded-full transition-all duration-200 gap-2"
                >
                  <Phone className="h-5 w-5" />
                  703-919-0029
                </Button>
              </a>
            </div>

            {/* Trust micro-copy */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-white/45 text-sm">
              {[
                "✓ Free Consultation",
                "✓ Personalized Design Process",
                "✓ Heirloom-Quality Craftsmanship",
                "✓ Culturally & Spiritually Inspired",
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Process steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative"
            >
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-sm hover:bg-white/8 transition-colors">
                <div className="font-display text-5xl font-black text-[#D4A017]/25 mb-3 leading-none">
                  {step.num}
                </div>
                <h4 className="font-display text-xl font-bold text-white mb-2">{step.title}</h4>
                <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
              </div>
              {i < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-6 text-[#D4A017]/40 text-2xl">
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
