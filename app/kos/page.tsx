"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import KosCard from "@/components/kos-card"
import { Filter } from "lucide-react"

const allKos = [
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
  {
    id: 5,
    name: "Kos Putri Elegan",
    location: "Jl. Gatot Subroto No. 12, Malang",
    price: 1900000,
    gender: "Putri",
    rating: 4.8,
    reviews: 112,
    image: "/elegant-dormitory-for-female.jpg",
  },
  {
    id: 6,
    name: "Kos Campur Terjangkau",
    location: "Jl. Veteran No. 34, Malang",
    price: 1400000,
    gender: "Campur",
    rating: 4.5,
    reviews: 76,
    image: "/affordable-dormitory-mixed.jpg",
  },
  {
    id: 7,
    name: "Kos Putra Premium",
    location: "Jl. Kawi No. 89, Malang",
    price: 2200000,
    gender: "Putra",
    rating: 4.9,
    reviews: 203,
    image: "/premium-dormitory-for-male.jpg",
  },
  {
    id: 8,
    name: "Kos Putri Nyaman",
    location: "Jl. Basuki Rahmat No. 56, Malang",
    price: 1700000,
    gender: "Putri",
    rating: 4.7,
    reviews: 134,
    image: "/comfortable-dormitory-for-female.jpg",
  },
]

export default function KosListPage() {
  const [selectedGender, setSelectedGender] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredKos = allKos.filter((kos) => {
    const matchesGender = !selectedGender || kos.gender === selectedGender
    const matchesSearch =
      kos.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      kos.location.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesGender && matchesSearch
  })

  const genders = ["Putra", "Putri", "Campur"]

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-br from-primary-light via-background to-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Daftar Kos Tersedia</h1>
            <p className="text-lg text-muted-foreground mb-6">Temukan kos yang sesuai dengan kebutuhan Anda</p>

            {/* Search Bar */}
            <input
              type="text"
              placeholder="Cari berdasarkan nama atau lokasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filter */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:w-64 flex-shrink-0"
            >
              <div className="bg-background rounded-2xl shadow-md border border-border p-6 sticky top-20">
                <div className="flex items-center gap-2 mb-6">
                  <Filter size={20} className="text-primary" />
                  <h3 className="font-bold text-lg text-foreground">Filter</h3>
                </div>

                {/* Gender Filter */}
                <div>
                  <h4 className="font-semibold text-foreground mb-4">Jenis Kamar</h4>
                  <div className="space-y-3">
                    <button
                      onClick={() => setSelectedGender(null)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                        selectedGender === null ? "bg-primary text-white" : "bg-muted text-foreground hover:bg-border"
                      }`}
                    >
                      Semua
                    </button>
                    {genders.map((gender) => (
                      <button
                        key={gender}
                        onClick={() => setSelectedGender(gender)}
                        className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                          selectedGender === gender
                            ? "bg-primary text-white"
                            : "bg-muted text-foreground hover:bg-border"
                        }`}
                      >
                        {gender}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Results Count */}
                <div className="mt-6 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Menampilkan <span className="font-bold text-foreground">{filteredKos.length}</span> kos
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Kos Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex-1"
            >
              {filteredKos.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredKos.map((kos, index) => (
                    <motion.div
                      key={kos.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <KosCard kos={kos} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                  <p className="text-lg text-muted-foreground mb-4">Tidak ada kos yang sesuai dengan filter Anda</p>
                  <button
                    onClick={() => {
                      setSelectedGender(null)
                      setSearchQuery("")
                    }}
                    className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
                  >
                    Reset Filter
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
