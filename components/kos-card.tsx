"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { MapPin, Star } from "lucide-react"

interface KosCardProps {
  kos: {
    id: number
    name: string
    location: string
    price: number
    gender: string
    rating: number
    reviews: number
    image: string
  }
}

export default function KosCard({ kos }: KosCardProps) {
  const genderColor = {
    Putra: "bg-blue-100 text-blue-700",
    Putri: "bg-pink-100 text-pink-700",
    Campur: "bg-purple-100 text-purple-700",
  }

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-background rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-border group"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <Image
          src={kos.image || "/placeholder.svg"}
          alt={kos.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileHover={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-sm font-semibold ${genderColor[kos.gender as keyof typeof genderColor]}`}
        >
          {kos.gender}
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
          {kos.name}
        </h3>

        {/* Location */}
        <div className="flex items-start gap-2 mb-3">
          <MapPin size={16} className="text-primary flex-shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground line-clamp-2">{kos.location}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-warning text-warning" />
            <span className="font-semibold text-foreground">{kos.rating}</span>
          </div>
          <span className="text-sm text-muted-foreground">({kos.reviews})</span>
        </div>

        {/* Price and Button */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Mulai dari</p>
            <p className="text-lg font-bold text-primary">Rp {(kos.price / 1000000).toFixed(1)}jt</p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href={`/kos/${kos.id}`}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-sm font-semibold shadow-md hover:shadow-lg"
            >
              Lihat
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
