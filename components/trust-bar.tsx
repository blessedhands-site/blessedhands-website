export function TrustBar() {
  const items = [
    "✦ Est. March 2017",
    "Nationally Exhibited Artist",
    "100+ Custom Commissions",
    "Handcrafted in Virginia, USA",
    "Culturally Inspired Designs",
    "Spiritually Grounded Art",
    "Fiber Art · Quilts · Prints",
    "Custom Commissions Welcome",
    "Heirloom Quality Guaranteed",
    "Janette Holland, Principal Artist",
  ]

  const doubled = [...items, ...items]

  return (
    <div className="bg-[#1E0B40] overflow-hidden py-4 border-y-2 border-[#D4A017]/25 relative">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#1E0B40] to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#1E0B40] to-transparent z-10 pointer-events-none" />

      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 mx-5 text-white/75 text-sm font-medium whitespace-nowrap"
          >
            <span className="text-[#D4A017] text-sm">◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
