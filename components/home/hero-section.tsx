"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Search } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary-light via-background to-background py-20 md:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary opacity-5 rounded-full blur-3xl -ml-48 -mb-48" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Temukan Kos <span className="text-primary">Idamanmu</span> di Kos Hunter
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Platform terpercaya untuk mencari dan memesan kos dengan mudah. Ribuan pilihan kos berkualitas menanti Anda.
          </p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-8"
          >
            <input
              type="text"
              placeholder="Cari kos berdasarkan lokasi..."
              className="flex-1 px-6 py-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <Link
              href="/kos"
              className="px-8 py-4 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all duration-300 flex items-center justify-center gap-2 font-semibold shadow-lg hover:shadow-xl"
            >
              <Search size={20} />
              <span>Cari Sekarang</span>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto"
          >
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-primary">1000+</p>
              <p className="text-sm text-muted-foreground">Kos Tersedia</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-primary">5000+</p>
              <p className="text-sm text-muted-foreground">Pengguna Aktif</p>
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-primary">4.8★</p>
              <p className="text-sm text-muted-foreground">Rating</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
