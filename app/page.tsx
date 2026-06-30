import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TrustBar } from "@/components/trust-bar"
import { CollectionsSection } from "@/components/collections-section"
import { AboutSection } from "@/components/about-section"
import { CommissionCta } from "@/components/commission-cta"
import { GalleryPreview } from "@/components/gallery-preview"
import { FooterSection } from "@/components/footer-section"

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TrustBar />
      <CollectionsSection />
      <AboutSection />
      <CommissionCta />
      <GalleryPreview />
      <FooterSection />
    </main>
  )
}
