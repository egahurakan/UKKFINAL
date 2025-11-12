"use client"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/home/hero-section"
import PopularKos from "@/components/home/popular-kos"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PopularKos />
      <Footer />
    </main>
  )
}
