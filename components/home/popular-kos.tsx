"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import KosCard from "@/components/kos-card"

const popularKos = [
  {
    id: 1,
    name: "Kos Nyaman Putra",
    location: "Jl. Merdeka No. 123, Malang",
    price: 1500000,
    gender: "Putra",
    rating: 4.8,
    reviews: 124,
    image: "/dormitory-room-for-male-students.jpg",
  },
  {
    id: 2,
    name: "Kos Putri Asri",
    location: "Jl. Ahmad Yani No. 45, Malang",
    price: 1800000,
    gender: "Putri",
    rating: 4.9,
    reviews: 98,
    image: "/dormitory-room-for-female-students.jpg",
  },
  {
    id: 3,
    name: "Kos Campur Modern",
    location: "Jl. Diponegoro No. 78, Malang",
    price: 2000000,
    gender: "Campur",
    rating: 4.7,
    reviews: 156,
    image: "/modern-dormitory-room-mixed.jpg",
  },
  {
    id: 4,
    name: "Kos Putra Strategis",
    location: "Jl. Sudirman No. 56, Malang",
    price: 1600000,
    gender: "Putra",
    rating: 4.6,
    reviews: 87,
    image: "/comfortable-dormitory-for-male.jpg",
  },
]

export default function PopularKos() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Kos Populer Pilihan</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Temukan kos-kos terbaik dengan rating tertinggi dari pengguna kami
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {popularKos.map((kos) => (
            <motion.div key={kos.id} variants={itemVariants}>
              <KosCard kos={kos} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/kos"
            className="inline-block px-8 py-4 bg-primary text-white rounded-xl hover:bg-primary-dark transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
          >
            Lihat Semua Kos
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
